export function money(n: number) {
  return new Intl.NumberFormat("en-BD", { style: "currency", currency: "BDT" }).format(n);
}
