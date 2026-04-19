import { z } from "zod";

const chronologyValueSchema = z.object({
  year: z.number(),
  month: z.number().min(1).max(12).optional(),
  day: z.number().min(1).max(31).optional(),
  precision: z.enum(["year", "month", "day"]).default("year")
});

const sourceSchema = z.object({
  textbook: z.string().optional(),
  publisher: z.string().optional(),
  class: z.string().optional(),
  folder: z.string().optional(),
  notes: z.array(z.string()).optional()
});

const itemSchema = z.object({
  id: z.string(),
  title: z.string(),
  date_display: z.string().optional(),
  description: z.string().optional(),
  value: chronologyValueSchema.or(z.number()),
  chapter: z.string().optional(),
  source_pdf: z.string().optional(),
  image_search_term: z.string().optional(),
  image_url: z.string().optional()
});

export const packSchema = z.object({
  pack_id: z.string(),
  title: z.string(),
  subtitle: z.string(),
  comparison_type: z.enum(["chronology", "number"]),
  higher_label: z.string(),
  lower_label: z.string(),
  value_label: z.string(),
  source: sourceSchema.optional(),
  items: z.array(itemSchema).min(2)
});

export type Pack = z.infer<typeof packSchema>;
export type PackItem = Pack["items"][number];
export type ComparisonType = Pack["comparison_type"];

export function comparePackItems(
  left: PackItem,
  right: PackItem,
  comparisonType: ComparisonType
) {
  const leftValue = normalizeComparableValue(left.value, comparisonType);
  const rightValue = normalizeComparableValue(right.value, comparisonType);

  return leftValue === rightValue ? 0 : leftValue < rightValue ? -1 : 1;
}

export function formatPackValue(item: PackItem, comparisonType: ComparisonType) {
  if (comparisonType === "chronology" && item.date_display) {
    return item.date_display;
  }

  if (typeof item.value === "number") {
    return Intl.NumberFormat("en-US").format(item.value);
  }

  const month = item.value.month ? `${String(item.value.month).padStart(2, "0")}` : "01";
  const day = item.value.day ? `${String(item.value.day).padStart(2, "0")}` : "01";

  return `${item.value.year}-${month}-${day}`;
}

function normalizeComparableValue(
  value: PackItem["value"],
  comparisonType: ComparisonType
) {
  if (comparisonType === "number" && typeof value === "number") {
    return value;
  }

  if (typeof value === "number") {
    return value;
  }

  const year = value.year;
  const month = value.month ?? 1;
  const day = value.day ?? 1;

  return year * 10000 + month * 100 + day;
}
