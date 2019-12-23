export interface LocalStorageInterface{
  set: (key: string, obj: any) => void;
  get: (key: string) => any;
  remove: (key: string) => void;
}