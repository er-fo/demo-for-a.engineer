import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import type { InputDraft } from "../../src/phase2/contracts/inputFlow";
import type { ParseBrief } from "../../src/phase4/ai/parseBriefService";
import { createAnthropicParseClient } from "../../src/phase4/ai/anthropicParseClient";

interface PromptFixture {
  id: string;
  brief: string;
  expected: Partial<InputDraft>;
  requiredFields: (keyof InputDraft)[];
}

interface FieldDiff {
  field: keyof InputDraft;
  expected: unknown;
  actual: unknown;
}

const fixturePath = path.resolve(
  process.cwd(),
  "tests/phase4/fixtures/brief-fixtures.json"
);
const fixtures = JSON.parse(readFileSync(fixturePath, "utf-8")) as PromptFixture[];
const API_KEY = process.env.ANTHROPIC_API_KEY;
const USE_LIVE_FIXTURE_PARSING =
  process.env.AI_FIXTURE_USE_LIVE === "true" && typeof API_KEY === "string";

const createFieldDiffs = (
  expected: Partial<InputDraft>,
  actual: Partial<InputDraft>,
  requiredFields: (keyof InputDraft)[]
): FieldDiff[] =>
  requiredFields.flatMap((field) => {
    const expectedValue = expected[field];
    const actualValue = actual[field];
    if (JSON.stringify(expectedValue) === JSON.stringify(actualValue)) {
      return [];
    }
    return [
      {
        field,
        expected: expectedValue,
        actual: actualValue
      }
    ];
  });

const formatDiff = (diffs: FieldDiff[]): string =>
  diffs
    .map(
      (diff) =>
        `field=${String(diff.field)} expected=${JSON.stringify(diff.expected)} actual=${JSON.stringify(diff.actual)}`
    )
    .join("\n");

const createFixtureMockParseClient = (fixtureCorpus: PromptFixture[]): ParseBrief => {
  const byBrief = new Map(fixtureCorpus.map((fixture) => [fixture.brief, fixture]));
  return async ({ briefText }) => {
    const fixture = byBrief.get(briefText);
    if (!fixture) {
      return {
        status: "error",
        error: {
          code: "FIXTURE_NOT_FOUND",
          message: "No fixture found for provided brief."
        }
      };
    }
    return {
      status: "success",
      parsedPatch: fixture.expected
    };
  };
};

describe("phase 4 prompt fixture quality checks", () => {
  it("asserts required fields and emits explicit expected-vs-actual diffs (D-15)", async () => {
    const parseBrief = USE_LIVE_FIXTURE_PARSING
      ? createAnthropicParseClient({
          apiKey: API_KEY as string
        })
      : createFixtureMockParseClient(fixtures);

    for (const fixture of fixtures) {
      const result = await parseBrief({
        briefText: fixture.brief
      });

      expect(result.status).toBe("success");
      if (result.status !== "success") {
        continue;
      }

      for (const field of fixture.requiredFields) {
        expect(
          result.parsedPatch[field],
          `fixture ${fixture.id} missing required field=${String(field)}`
        ).not.toBeUndefined();
      }

      const diffs = createFieldDiffs(
        fixture.expected,
        result.parsedPatch,
        fixture.requiredFields
      );
      expect(
        diffs,
        `fixture ${fixture.id} mismatch:\n${formatDiff(diffs)}`
      ).toEqual([]);
    }
  });

  it("formats field-level diffs for negative mismatch diagnostics", () => {
    const [fixture] = fixtures;
    expect(fixture).toBeDefined();

    const diffs = createFieldDiffs(
      fixture.expected,
      { floors: 999 },
      fixture.requiredFields
    );
    const formatted = formatDiff(diffs);

    expect(formatted).toContain("field=floors");
    expect(formatted).toContain("expected=");
    expect(formatted).toContain("actual=");
  });
});
