import { z } from "zod";

export const shipmentStatusSchema = z.enum([
  "geplant",
  "im_hof",
  "an_rampe",
  "verspaetet",
  "abgefertigt",
]);

export const cargoPrioritySchema = z.enum(["normal", "express", "kuehlkette"]);

export const createShipmentSchema = z.object({
  reference: z
    .string()
    .trim()
    .min(4, "Referenznummer muss mindestens 4 Zeichen haben")
    .max(32),
  carrier: z.string().trim().min(2, "Spedition ist erforderlich").max(60),
  licensePlate: z
    .string()
    .trim()
    .min(3, "Kennzeichen ist erforderlich")
    .max(20),
  origin: z.string().trim().min(2).max(60),
  destination: z.string().trim().min(2).max(60),
  etaTime: z.string().regex(/^\d{2}:\d{2}$/, "Format HH:mm erforderlich"),
  slotWindow: z
    .string()
    .trim()
    .min(5)
    .max(30),
  weightTons: z.coerce.number().min(0.5).max(44),
  pallets: z.coerce.number().int().min(1).max(66),
  priority: cargoPrioritySchema,
  status: shipmentStatusSchema.optional(),
  dockId: z.string().trim().nullable().optional(),
  delayMinutes: z.coerce.number().int().min(0).max(480).optional(),
  notes: z.string().trim().max(240).optional(),
});

export const updateShipmentSchema = z
  .object({
    status: shipmentStatusSchema.optional(),
    dockId: z.string().trim().nullable().optional(),
    delayMinutes: z.coerce.number().int().min(0).max(480).optional(),
    etaTime: z
      .string()
      .regex(/^\d{2}:\d{2}$/)
      .optional(),
    slotWindow: z.string().trim().min(5).max(30).optional(),
    notes: z.string().trim().max(240).optional(),
  })
  .refine((val) => Object.keys(val).length > 0, {
    message: "Mindestens ein Feld zum Aktualisieren erforderlich",
  });
