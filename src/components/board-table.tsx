import { boardFacts, boardSources } from "@/data/boards";
import { External } from "./page";

export function BoardTable({ rows = boardFacts.length }: { rows?: number }) {
  return (
    <div>
      <table className="w-full border-collapse text-left max-sm:block">
        <caption className="sr-only">NIOS and BOSSE compared</caption>
        <thead className="max-sm:sr-only">
          <tr className="border-b-2 border-ink">
            <th scope="col" className="w-1/4 py-3 pr-4 font-normal text-ink-soft">
              Question
            </th>
            <th scope="col" className="w-3/8 py-3 pr-4 text-lg font-bold">
              NIOS
            </th>
            <th scope="col" className="w-3/8 py-3 text-lg font-bold">
              BOSSE
            </th>
          </tr>
        </thead>
        <tbody className="max-sm:block">
          {boardFacts.slice(0, rows).map((f) => (
            <tr key={f.label} className="border-b border-rule align-top max-sm:block max-sm:py-3">
              <th scope="row" className="py-3 pr-4 font-semibold max-sm:block max-sm:py-0 max-sm:text-lg">
                {f.label}
              </th>
              <td className="py-3 pr-4 max-sm:block max-sm:py-0.5">
                <b className="sm:hidden">NIOS: </b>
                {f.nios}
              </td>
              <td className="py-3 max-sm:block max-sm:py-0.5">
                <b className="sm:hidden">BOSSE: </b>
                {f.bosse}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-4 text-sm text-ink-soft">
        Checked in December 2026. Boards change fees and dates, so confirm before you pay. Sources:{" "}
        {boardSources.map((s, i) => (
          <span key={s.url}>
            {i > 0 && ", "}
            <External href={s.url}>{s.label}</External>
          </span>
        ))}
        .
      </p>
    </div>
  );
}
