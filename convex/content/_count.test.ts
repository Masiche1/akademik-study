import { it } from "vitest";
import { writeFileSync } from "node:fs";
import { ALL_GRADES } from "./all.ts";
it("counts", () => {
  const lines: string[] = [];
  for (const g of ALL_GRADES) {
    const n = g.strands.reduce(
      (a, s) =>
        a +
        s.subStrands.reduce(
          (b, sub) =>
            b + sub.concepts.reduce((c, con) => c + con.questions.length, 0),
          0,
        ),
      0,
    );
    lines.push(`${n}\t${g.subject ?? "mathematics"}/grade${g.grade}`);
  }
  writeFileSync("content-counts.txt", lines.sort().join("\n"));
});
