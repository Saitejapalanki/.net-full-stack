export function LogClass<T extends Function>(constructor: T): T {
  console.log(`[LogClass] Class decorated: ${constructor.name}`);
  return constructor;
}