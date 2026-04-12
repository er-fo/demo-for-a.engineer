import { z } from "zod";

const areaSchema = z
  .object({
    value: z.number().positive("footprintArea.value must be greater than 0"),
    unit: z.literal("m2", {
      errorMap: () => ({ message: "footprintArea.unit must be 'm2'" })
    })
  })
  .strict();

const lengthSchema = z
  .object({
    value: z
      .number()
      .min(2, "floorToFloorHeight.value must be >= 2m")
      .max(6, "floorToFloorHeight.value must be <= 6m"),
    unit: z.literal("m", {
      errorMap: () => ({ message: "floorToFloorHeight.unit must be 'm'" })
    })
  })
  .strict();

export const canonicalInputSchema = z.object({
  scenario: z.literal("mid-rise residential"),
  footprintArea: areaSchema,
  floors: z
    .number()
    .int("floors must be an integer")
    .min(1, "floors must be at least 1"),
  floorToFloorHeight: lengthSchema,
  facadeAssumption: z.enum(["standard", "high-performance"]).default("standard"),
  materialProxy: z.enum(["concrete", "timber"]).default("concrete")
}).strict();

export type CanonicalInput = z.infer<typeof canonicalInputSchema>;
