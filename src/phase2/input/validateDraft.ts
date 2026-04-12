import { canonicalInputSchema } from "../../core/schema/canonicalInputSchema";
import type { CanonicalInput } from "../../core/schema/canonicalInputSchema";
import type { InputDraft, ValidationIssue } from "../contracts/inputFlow";

export type FieldErrors = Record<string, string>;

export type DraftValidationResult =
  | {
      canGenerate: true;
      parsed: CanonicalInput;
      issues: [];
      fieldErrors: FieldErrors;
    }
  | {
      canGenerate: false;
      issues: ValidationIssue[];
      fieldErrors: FieldErrors;
    };

const toFieldPath = (path: (string | number)[]): string =>
  path.map((segment) => String(segment)).join(".");

export const validateDraft = (draft: InputDraft): DraftValidationResult => {
  const result = canonicalInputSchema.safeParse(draft);

  if (result.success) {
    return {
      canGenerate: true,
      parsed: result.data,
      issues: [],
      fieldErrors: {}
    };
  }

  const issues: ValidationIssue[] = result.error.issues.map((issue) => ({
    path: toFieldPath(issue.path),
    message: issue.message,
    code: issue.code
  }));

  const fieldErrors: FieldErrors = {};
  for (const issue of issues) {
    if (!(issue.path in fieldErrors)) {
      fieldErrors[issue.path] = issue.message;
    }
  }

  return {
    canGenerate: false,
    issues,
    fieldErrors
  };
};
