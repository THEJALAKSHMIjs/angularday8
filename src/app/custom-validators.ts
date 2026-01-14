export function required(value: string): boolean {
  return value !== undefined && value.trim() !== '';
}

export function email(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export function minLength(value: string, len: number): boolean {
  return value.length >= len;
}

export function phone(value: string): boolean {
  return /^[6-9]\d{9}$/.test(value);
}
