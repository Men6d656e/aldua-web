export function formatPkr(value: number) {
  return new Intl.NumberFormat("en-PK", { style: "currency", currency: "PKR", maximumFractionDigits: 0 }).format(value);
}

export function formatPkrLac(value: number) {
  const lac = value / 100000;
  if (lac >= 100) {
    const cr = lac / 100;
    return `PKR ${cr.toFixed(2)} Crore`;
  }
  return `PKR ${lac.toFixed(1)} lac`;
}

export function marlaToSqft(marla: number | string) {
  return Math.round(Number(marla) * 272.25);
}