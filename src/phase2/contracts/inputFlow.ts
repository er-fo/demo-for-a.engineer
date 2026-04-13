import type { CanonicalInput } from "../../core/schema/canonicalInputSchema";

export type InputMode = "sample" | "manual" | "ai-brief";

export interface InputDraft extends CanonicalInput {}

export interface InputModeState {
  currentMode: InputMode;
  hasExplicitReset: boolean;
}

export interface ValidationIssue {
  path: string;
  message: string;
  code: string;
}

export type InputValidationResult =
  | {
      status: "valid";
      parsed: CanonicalInput;
    }
  | {
      status: "invalid";
      issues: ValidationIssue[];
    };

export interface ActiveInputSnapshot {
  input: CanonicalInput;
  sourceMode: InputMode;
  updatedAtIso: string;
}
