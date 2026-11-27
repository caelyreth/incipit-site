/**
 * A string with its `{name}` holes filled.
 */
export function fill(template: string, values: Record<string, string>) {
  return template.replaceAll(/\{(\w+)\}/g, (hole, name: string) =>
    Object.hasOwn(values, name) ? (values[name] ?? hole) : hole,
  )
}
