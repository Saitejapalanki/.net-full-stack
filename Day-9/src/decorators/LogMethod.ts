export function LogMethod(
  target: object,
  propertyKey: string,
  descriptor: PropertyDescriptor
): PropertyDescriptor {
  const originalMethod = descriptor.value as (...args: unknown[]) => unknown;

  descriptor.value = function (...args: unknown[]): unknown {
    console.log(`[LogMethod] Executing method: ${propertyKey}`);
    return originalMethod.apply(this, args);
  };

  return descriptor;
}