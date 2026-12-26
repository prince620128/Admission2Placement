/** Monthly payment on a reducing balance. A 0% loan is split evenly. */
export function emi(amount: number, yearlyRate: number, months: number) {
  if (amount <= 0 || months <= 0) return 0;
  const r = yearlyRate / 1200;
  return r === 0 ? amount / months : (amount * r) / (1 - (1 + r) ** -months);
}

/** Months until the extra salary covers the fee, or null when it never does. */
export function payback(fee: number, extraPerMonth: number) {
  return extraPerMonth > 0 ? Math.ceil(fee / extraPerMonth) : null;
}
