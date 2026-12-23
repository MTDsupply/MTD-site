import { Claim, SHOW_UNVERIFIED } from "./Claim";

/**
 * Brief, section 6.4: two columns with identical structure so the difference
 * is obvious. The "needs" row is the certified fact (home-compostable
 * certification versus industrial). The Victoria row rests on the CRD's
 * organics page (to-go cups and compostable plastics are not accepted in food
 * scraps, source `crd` in learn.ts), which is also why our column says home
 * compost only. The founders confirmed the residue row on 2026-11-27.
 */
export function PlaVsPha({ compact = false }: { compact?: boolean }) {
  const rows: { label: string; pla: React.ReactNode; pha: React.ReactNode; verified: boolean }[] = [
    { label: "Needs", pla: "An industrial compost facility", pha: "Your backyard bin", verified: true },
    { label: "In Victoria", pla: "Usually the dump", pha: "Your home compost", verified: true },
    { label: "Leaves behind", pla: "Fragments", pha: "Soil", verified: true },
  ];
  const shown = rows.filter((r) => r.verified || SHOW_UNVERIFIED);
  return (
    <div className={`grid overflow-hidden border-2 border-ink ${compact ? "text-[15px]" : "text-[16px] md:text-[18px]"}`}>
      <div className="grid grid-cols-[1fr_1.3fr_1.3fr] border-b-2 border-ink md:grid-cols-[1fr_2fr_2fr]">
        <div className="p-3 md:p-5" />
        <div className="border-l border-line p-3 md:p-5">
          <p className="font-poster text-[20px] uppercase leading-[0.9] md:text-[28px]">Most &ldquo;compostable&rdquo; cups</p>
          <p className="t-label mt-1">PLA</p>
        </div>
        <div className="border-l border-line bg-paper-light p-3 md:p-5">
          <p className="font-poster text-[20px] uppercase leading-[0.9] md:text-[28px]">Made to Disappear</p>
          <p className="t-label mt-1">PHA</p>
        </div>
      </div>
      {shown.map((r, i) => (
        <div key={r.label} className={`grid grid-cols-[1fr_1.3fr_1.3fr] md:grid-cols-[1fr_2fr_2fr] ${i < shown.length - 1 ? "border-b border-line" : ""}`}>
          <div className="p-3 font-bold md:p-5">{r.label}</div>
          <div className="border-l border-line p-3 md:p-5">
            <Claim verified={r.verified}>{r.pla}</Claim>
          </div>
          <div className="border-l border-line bg-paper-light p-3 font-bold md:p-5">
            <Claim verified={r.verified}>{r.pha}</Claim>
          </div>
        </div>
      ))}
    </div>
  );
}
