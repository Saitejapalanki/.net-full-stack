const values = new WeakMap<object, Map<string, unknown>>();

export function Required(target: object, propertyKey: string): void {
  const storageKey = propertyKey;

  Object.defineProperty(target, propertyKey, {
    get: function (): unknown {
      return values.get(this)?.get(storageKey);
    },
    set: function (value: unknown): void {
      if (value === undefined || value === null || String(value).trim() === "") {
        throw new Error(`${propertyKey} is required and cannot be empty.`);
      }

      let instanceValues = values.get(this);
      if (!instanceValues) {
        instanceValues = new Map<string, unknown>();
        values.set(this, instanceValues);
      }
      instanceValues.set(storageKey, value);
    },
    enumerable: true,
    configurable: true
  });
}