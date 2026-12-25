function toData({ props, propsValue }: ToDataParams): Record<string, unknown> {
  const declared = Object.keys(props).map((name): [string, unknown] => [name, propsValue[name]]);
  return Object.fromEntries(declared.filter(([, value]) => !isUntouched(value)));
}

function requireText({ value, label }: { value: unknown; label: string }): void {
  if (!hasText(value)) {
    throw new Error(`${label} is required.`);
  }
}

function requireRecords({ value, label }: { value: unknown; label: string }): unknown[] {
  if (!Array.isArray(value) || value.length === 0) {
    throw new Error(`${label} must be a JSON array with at least one record.`);
  }
  return value;
}

function hasText(value: unknown): boolean {
  return String(value ?? '').trim() !== '';
}

function isUntouched(value: unknown): boolean {
  return value === undefined || value === null || ['""', '[]', '{}'].includes(JSON.stringify(value));
}

export const talkableInput = { toData, requireText, requireRecords, hasText };

type ToDataParams = {
  props: Record<string, unknown>;
  propsValue: Record<string, unknown>;
};
