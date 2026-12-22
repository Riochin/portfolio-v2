import { describe, expect, it } from "vitest";

import { getWorkBySlug } from "@/data";
import type { Hackathon, Work } from "@/data/types";
import { workFacts } from "./work-meta";

const base = getWorkBySlug("off")!;

function teamFact(team: Pick<Hackathon, "teamName" | "members">) {
  const work = {
    ...base,
    hackathon: {
      event: { ja: "ハッカソン", en: "Some Hack" },
      teamSize: 3,
      start: "2026-01-01",
      end: "2026-01-02",
      ...team,
    },
  } as Work;
  return workFacts(work, "ja", (text) => text.ja).find(
    (fact) => fact.key === "team",
  );
}

describe("workFacts のチーム欄", () => {
  const members = [{ name: "るな" }, { name: "たか" }];

  it("チーム名とメンバーを段落で分ける", () => {
    expect(teamFact({ teamName: "チームA", members })?.value).toBe(
      "チームA\n\nるな・たか",
    );
  });

  it("片方だけでも出し、どちらも無ければ欄ごと出さない", () => {
    expect(teamFact({ teamName: "チームA" })?.value).toBe("チームA");
    expect(teamFact({ members })?.value).toBe("るな・たか");
    expect(teamFact({})).toBeUndefined();
  });
});
