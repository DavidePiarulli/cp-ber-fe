export function euros(cents: number): string {
  const v = (cents / 100).toFixed(2);
  return `€${v}`;
}