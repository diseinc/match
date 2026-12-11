export const _: unique symbol;

type Handler<T, R> = (value: T) => R;

export interface MatchWithBuilder<T, R = never> {
<U>(condition: typeof _, handler: Handler<T, U>): R | U;
<U>(condition: unknown, handler: Handler<T, U>): MatchWithBuilder<T, R | U>;
}

export interface MatchBuilder<R> {
<U>(condition: unknown, handler: Handler<any, U>): MatchBuilder<R | U>;
(value: any): R;
}

export function matchWith<T>(value: T): MatchWithBuilder<T>;
export function match<U>(
condition: unknown,
handler: Handler<any, U>
): MatchBuilder<U>;