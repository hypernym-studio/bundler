import { isUndefined } from '@hypernym/utils'

type AllowUndefined<T extends object> = T extends
  | ((...args: any[]) => any)
  | readonly any[]
  ? never
  : {
      [K in keyof T]: T extends Required<Pick<T, K>> ? T[K] : T[K] | undefined
    } & {}

type OmitUndefined<T> = {
  [
    K in keyof T as Exclude<T[K], undefined> extends never ? never : K
  ]-?: Exclude<T[K], undefined>
} & {}

export function omitUndefined<T extends object>(
  object: AllowUndefined<T>,
): OmitUndefined<T> {
  const result: Record<string, unknown> = {}

  for (const [key, value] of Object.entries(object)) {
    if (!isUndefined(value)) result[key] = value
  }

  return result as OmitUndefined<T>
}
