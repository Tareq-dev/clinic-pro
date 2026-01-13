export function makeId(prefix: string) {
  const n = Math.floor(Math.random() * 90000) + 10000;
  return `${prefix}-${n}`;
}
