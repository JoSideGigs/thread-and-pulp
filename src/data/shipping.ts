// US shipping charge in cents, by canvas size. Sizes are written smaller
// side first, e.g. "8x10".
const SHIPPING_CENTS_BY_SIZE: Record<string, number> = {
  "6x6": 895,
  "8x10": 1295,
  "11x14": 1695,
  "12x12": 1695,
  "16x20": 2495,
};

// Looks up the rate from a listing's dimensions string ("8 × 10 in",
// "16 × 20 in (H × W)"). Throws, so the build fails, when a size has no rate.
export function shippingCentsFor(dimensions: string): number {
  const numbers = dimensions.match(/\d+(?:\.\d+)?/g)?.slice(0, 2).map(Number);
  const key = numbers?.length === 2 ? numbers.sort((a, b) => a - b).join("x") : "";
  const cents = SHIPPING_CENTS_BY_SIZE[key];
  if (cents === undefined) {
    throw new Error(
      `No shipping rate for size "${dimensions}". Add it to src/data/shipping.ts.`,
    );
  }
  return cents;
}
