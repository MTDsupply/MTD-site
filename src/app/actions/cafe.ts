"use server";
import { z } from "zod";
import { createAdminClient } from "@/lib/supabase/admin";
import { notifyTeam } from "@/lib/email";
import { rateLimited } from "@/lib/ratelimit";
import { reportError } from "@/lib/monitoring";
import { CUPS_PER_WEEK, NEIGHBOURHOODS } from "@/data/site";

export type CafeState = { ok: boolean; message: string } | null;

/*
 * The café inquiry (brief, section 7): café name, contact, email, phone,
 * neighbourhood, cups a week, current supplier, message, plus what the
 * request is for. It lands in the existing quotes table (neighbourhood in the
 * address column, cups a week in the volume column, supplier and message in
 * notes), so no schema change, and the team gets the same email as before.
 */
const schema = z.object({
  kind: z.enum(["bulk", "sample", "printing"]).default("bulk"),
  cafe: z.string().min(1, "Tell us the café's name.").max(120),
  contactName: z.string().min(1, "And yours.").max(120),
  email: z.email("That email doesn't look right."),
  phone: z.string().max(40).optional(),
  neighbourhood: z.enum(NEIGHBOURHOODS as unknown as [string, ...string[]], { message: "Pick a neighbourhood." }),
  cupsPerWeek: z.enum(CUPS_PER_WEEK as unknown as [string, ...string[]], { message: "Roughly how many cups a week?" }),
  supplier: z.string().max(200).optional(),
  message: z.string().max(2000).optional(),
});

export async function submitCafeInquiry(_prev: CafeState, formData: FormData): Promise<CafeState> {
  // Honeypot: real visitors never see or fill this field. Pretend it worked.
  if (String(formData.get("website") ?? "").trim()) return { ok: true, message: "Got it." };
  if (await rateLimited("quote", 5)) return { ok: false, message: "That's a lot of requests in a row. Give it a few minutes, or just email us." };
  const parsed = schema.safeParse({
    kind: String(formData.get("kind") ?? "bulk"),
    cafe: String(formData.get("cafe") ?? "").trim(),
    contactName: String(formData.get("contactName") ?? "").trim(),
    email: String(formData.get("email") ?? "").trim(),
    phone: String(formData.get("phone") ?? "").trim() || undefined,
    neighbourhood: String(formData.get("neighbourhood") ?? ""),
    cupsPerWeek: String(formData.get("cupsPerWeek") ?? ""),
    supplier: String(formData.get("supplier") ?? "").trim() || undefined,
    message: String(formData.get("message") ?? "").trim() || undefined,
  });
  if (!parsed.success) return { ok: false, message: parsed.error.issues[0]?.message ?? "Check the form." };
  const q = parsed.data;
  const kindLabel = { bulk: "Switch my café", sample: "Sample pack", printing: "Custom printing" }[q.kind];
  const notes = [`Request type: ${kindLabel}.`, q.supplier ? `Current supplier: ${q.supplier}.` : "", q.message ?? ""].filter(Boolean).join(" ");

  const db = createAdminClient();
  if (db) {
    const { error } = await db.from("quotes").insert({
      company: q.cafe,
      contact_name: q.contactName,
      email: q.email,
      phone: q.phone ?? null,
      volume_per_month: `${q.cupsPerWeek} cups a week`,
      categories: ["cups", "lids"],
      delivery_address: `${q.neighbourhood}, Victoria, BC`,
      notes: notes || null,
    });
    if (error) {
      await reportError("cafe.insert", error, { email: q.email, cafe: q.cafe });
      return { ok: false, message: "Something broke on our end. Try again, or email us and we'll sort it." };
    }
  }

  await notifyTeam({
    subject: `${kindLabel}: ${q.cafe} (${q.neighbourhood})`,
    replyTo: q.email,
    text: [
      `Café: ${q.cafe}`,
      `Contact: ${q.contactName} <${q.email}> ${q.phone ?? ""}`,
      `Neighbourhood: ${q.neighbourhood}`,
      `Cups a week: ${q.cupsPerWeek}`,
      q.supplier ? `Current supplier: ${q.supplier}` : "",
      q.message ? `Message: ${q.message}` : "",
    ]
      .filter(Boolean)
      .join("\n"),
  });

  const reply = {
    bulk: "Got it, one of us will be in touch within a day with pricing and what switching looks like.",
    sample: "Got it, we'll check the café details and get a sample pack on its way within a day.",
    printing: "Got it, we'll reply within a day with what printing your logo on the cup involves.",
  }[q.kind];
  return { ok: true, message: reply };
}
