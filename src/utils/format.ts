import type { ExternalRating } from "@/types/game";

const oneDecimalFormatter = new Intl.NumberFormat("pt-BR", {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});
const countFormatter = new Intl.NumberFormat("pt-BR");
const dateFormatter = new Intl.DateTimeFormat("pt-BR", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

export function formatCommunityRating(rating: number): string {
  return oneDecimalFormatter.format(rating);
}

// Nota externa na escala original da fonte: inteira em 0–100, com uma casa em escalas pequenas (ex.: 0–5).
export function formatExternalRating({ value, scale }: ExternalRating): string {
  return scale > 10 ? String(Math.round(value)) : oneDecimalFormatter.format(value);
}

export function formatRatingCount(count: number): string {
  return `${countFormatter.format(count)} ${count === 1 ? "avaliação" : "avaliações"}`;
}

export function formatReleaseYear(isoDate: string | null): string | null {
  return isoDate ? isoDate.slice(0, 4) : null;
}

export function formatReleaseDate(isoDate: string | null): string | null {
  return isoDate ? dateFormatter.format(new Date(`${isoDate}T00:00:00Z`)) : null;
}
