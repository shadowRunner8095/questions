import { FetchState } from "./FetchState";

export class DefaultState<T> extends FetchState<T>{
  private static _timesCreated = 0;
  constructor(isFetching = false, data: T = null as T){
    super(isFetching, data)
    DefaultState._timesCreated++;
  }

  static get timesCreated(): number{
    return DefaultState._timesCreated
  }
}

