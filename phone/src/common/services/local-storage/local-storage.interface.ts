export interface ILocalStorage{
  init: () => Promise<any>;
  set: (key: string, obj: any) => void;
  get: (key: string) => any;
  remove: (key: string) => void;
}