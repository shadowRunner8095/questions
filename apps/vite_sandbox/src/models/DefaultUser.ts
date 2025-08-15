export class DefaultUser{
  private static _timesCreated = 0;

  static get timesCreated(): number{
    return DefaultUser._timesCreated
  }

  constructor(readonly name: string, readonly email: string){
    DefaultUser._timesCreated++;
  }
}