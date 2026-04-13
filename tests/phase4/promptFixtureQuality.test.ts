import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import type { InputDraft } from "../../src/phase2/contracts/inputFlow";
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

describe("phase 4 prompt fixture quality checks", () => {
  it("asserts required fields and emits explicit expected-vs-actual diffs (D-15)", async () => {
    const parseBrief = createAnthropicParseClient({
      apiKey: process.env.ANTHROPIC_API_KEY
    });

    for (const fixture of fixtures) {
      const result = await parseBrief({
        briefText: fixture.brief
      });

      expect(result.status).toBe("success");
      if (result.status !== "success") {
        continue;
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
