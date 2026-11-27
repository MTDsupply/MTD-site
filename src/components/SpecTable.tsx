import Link from "next/link";
import type { Cert, Product } from "@/lib/catalog/types";
import { count } from "@/lib/format";
import { hasCase, unitsFor } from "@/lib/units";

export function SpecTable({ product, cert }: { product: Product; cert?: Cert }) {
  const rows: [string, React.ReactNode][] = [
    ["SKU", <span key="sku" className="sku">{product.sku}</span>],
    ["Material", product.material],
    ["Lining", product.specs.lining ?? "—"],
    ["Size", product.size],
    ["Capacity", product.specs.capacity ?? "—"],
    ["Rim diameter", product.specs.rimDiameter ?? "—"],
    ["Length", product.specs.length ?? "—"],
    ["Case count", hasCase(product) ? `${count(product.caseCount)} units` : "—"],
    ["Pack sizes", unitsFor(product).filter((u) => u.kind === "pack").map((u) => count(u.count)).join(", ")],
    ["Case dimensions", product.specs.caseDimensions ?? "—"],
    ["Case weight", product.specs.caseWeight ?? "—"],
    // The certification rows belong to the certified material (cups and lids); the bamboo straws carry no claim.
    ["Certification", product.categorySlug === "straws" ? "—" : cert ? cert.name : "In testing"],
    ["Certifier", product.categorySlug === "straws" ? "—" : cert ? cert.certifier : "TÜV Austria"],
    [
      "Certificate",
      cert ? (
        <Link key="cert" href={`/certifications#${product.sku}`} className="link-proof">
          {cert.number ? `No. ${cert.number}` : "View on the certifications page"}
        </Link>
      ) : (
        "—"
      ),
    ],
  ].filter(([, v]) => v !== "—") as [string, React.ReactNode][];

  return (
    <table className="spec-table w-full text-sm">
      <tbody>
        {rows.map(([k, v]) => (
          <tr key={k}>
            <th scope="row">{k}</th>
            <td>{v}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
