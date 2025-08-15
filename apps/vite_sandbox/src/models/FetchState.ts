export class FetchState<T = unknown>{
  constructor(readonly isFetching = false, readonly data: T | null = null as (T | null)){}
}

