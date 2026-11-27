"use client";
import { useActionState } from "react";
import { submitCafeInquiry, type CafeState } from "@/app/actions/cafe";
import { CUPS_PER_WEEK, NEIGHBOURHOODS } from "@/data/site";
import type { QuoteKind } from "@/lib/quote-kinds";

const KINDS: [QuoteKind, string][] = [
  ["bulk", "Switch my café"],
  ["sample", "Send a sample pack first"],
  ["printing", "Print my logo on the cup"],
];

/** The café inquiry form from the brief (section 7), with the one question that decides what we send back. */
export function CafeInquiryForm({ presetKind = "bulk", presetSku }: { presetKind?: QuoteKind; presetSku?: string }) {
  const [state, action, pending] = useActionState<CafeState, FormData>(submitCafeInquiry, null);

  if (state?.ok) {
    return (
      <div className="poster bg-paper-light p-6 md:p-8" role="status">
        <h3 className="t-heading">Nice one.</h3>
        <p className="mt-3 max-w-[48ch] text-[16px]">{state.message}</p>
      </div>
    );
  }

  return (
    <form action={action} className="grid gap-5 bg-paper-light p-5 md:grid-cols-2 md:p-8">
      <div className="hidden md:col-span-2" aria-hidden="true">
        <label htmlFor="ci-website">Website</label>
        <input id="ci-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <fieldset className="md:col-span-2">
        <legend className="label">What do you need?</legend>
        <div className="mt-2 flex flex-wrap gap-x-6 gap-y-2">
          {KINDS.map(([value, label]) => (
            <label key={value} className="flex items-center gap-2 text-[15px]">
              <input type="radio" name="kind" value={value} defaultChecked={value === presetKind} />
              {label}
            </label>
          ))}
        </div>
      </fieldset>
      <div>
        <label className="label" htmlFor="ci-cafe">
          Café name
        </label>
        <input id="ci-cafe" name="cafe" required className="input" autoComplete="organization" />
      </div>
      <div>
        <label className="label" htmlFor="ci-name">
          Your name
        </label>
        <input id="ci-name" name="contactName" required className="input" autoComplete="name" />
      </div>
      <div>
        <label className="label" htmlFor="ci-email">
          Email
        </label>
        <input id="ci-email" name="email" type="email" required className="input" autoComplete="email" />
      </div>
      <div>
        <label className="label" htmlFor="ci-phone">
          Phone (optional)
        </label>
        <input id="ci-phone" name="phone" type="tel" className="input" autoComplete="tel" />
      </div>
      <div>
        <label className="label" htmlFor="ci-hood">
          Neighbourhood
        </label>
        <select id="ci-hood" name="neighbourhood" required className="input" defaultValue="">
          <option value="" disabled>
            Pick one
          </option>
          {NEIGHBOURHOODS.map((n) => (
            <option key={n} value={n}>
              {n}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label className="label" htmlFor="ci-cups">
          Cups a week, roughly
        </label>
        <select id="ci-cups" name="cupsPerWeek" required className="input" defaultValue="">
          <option value="" disabled>
            Best guess is fine
          </option>
          {CUPS_PER_WEEK.map((n) => (
            <option key={n} value={n}>
              {n}
            </option>
          ))}
        </select>
      </div>
      <div className="md:col-span-2">
        <label className="label" htmlFor="ci-supplier">
          Current supplier (optional)
        </label>
        <input id="ci-supplier" name="supplier" className="input" placeholder="Who you buy cups from now" />
      </div>
      <div className="md:col-span-2">
        <label className="label" htmlFor="ci-message">
          Anything else (optional)
        </label>
        <textarea id="ci-message" name="message" rows={3} className="input" defaultValue={presetSku ? `Interested in ${presetSku}.` : ""} />
      </div>
      {state && !state.ok ? (
        <p className="text-[15px] font-bold md:col-span-2" role="alert">
          {state.message}
        </p>
      ) : null}
      <div className="md:col-span-2">
        <button type="submit" className="btn btn-primary btn-lg" disabled={pending}>
          {pending ? "Sending…" : "Send it"}
        </button>
      </div>
    </form>
  );
}
