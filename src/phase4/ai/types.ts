import type { InputDraft } from "../../phase2/contracts/inputFlow";

export type ParseStatus = "idle" | "loading" | "success" | "error";

export type DraftFieldSource = "ai" | "user";

export type DraftFieldSources = Partial<Record<keyof InputDraft, DraftFieldSource>>;

export interface ParseErrorDetail {
  code: string;
  message: string;
  detail?: string;
}
