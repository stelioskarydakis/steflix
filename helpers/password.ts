export function isValidPassword(value: string): boolean {
  return value.length >= 6 && /[A-Z]/.test(value) && /[^a-zA-Z]/.test(value);
}
