const NUMBER = (process.env.NEXT_PUBLIC_WA_NUMBER ?? "").replace(/\D/g, "");

export const BUSINESS_NAME =
  process.env.NEXT_PUBLIC_BUSINESS_NAME ?? "Nida Travels";

export function waLink(message: string) {
  const base = NUMBER ? `https://wa.me/${NUMBER}` : "https://wa.me/";
  return `${base}?text=${encodeURIComponent(message)}`;
}
