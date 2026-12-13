// Indicative book printing prices, AMD per copy (A5, 80 g offset, 1+1, 130 g 4+0 laminated cover,
// glued softcover). Source: price table on the current staging site. Other bindings: on request.
export const PAGE_OPTIONS = [100, 200, 300, 400] as const;
export const RUN_OPTIONS = [100, 200, 300, 500] as const;

export const BOOK_PRICES: Record<number, Record<number, number>> = {
  100: { 100: 1850, 200: 1150, 300: 900, 500: 750 },
  200: { 100: 3100, 200: 1900, 300: 1450, 500: 1100 },
  300: { 100: 4350, 200: 2550, 300: 2000, 500: 1550 },
  400: { 100: 5650, 200: 3350, 300: 2550, 500: 1900 },
};

export const formatAmd = (n: number) => n.toLocaleString("ru-RU").replace(/ /g, " ");
