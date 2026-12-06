import type en from "../../messages/en.json";
import type fr from "../../messages/fr.json";

// Type-level check that messages/en.json and messages/fr.json have the same
// keys. A key missing from either file fails `next build`, and the error
// names the key ("hero.foo" does not satisfy the constraint 'true').
type Paths<T, P extends string = ""> = {
  [K in keyof T & string]: T[K] extends string
    ? `${P}${K}`
    : Paths<T[K], `${P}${K}.`>;
}[keyof T & string];

type NoneMissing<Missing> = [Missing] extends [never] ? true : Missing;
type Assert<T extends true> = T;

export type FrHasEveryEnKey = Assert<
  NoneMissing<Exclude<Paths<typeof en>, Paths<typeof fr>>>
>;
export type EnHasEveryFrKey = Assert<
  NoneMissing<Exclude<Paths<typeof fr>, Paths<typeof en>>>
>;
