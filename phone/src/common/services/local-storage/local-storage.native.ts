import SyncStorage from 'sync-storage';
import {ILocalStorage} from './local-storage.interface';

class LocalStorage implements ILocalStorage{

  async init(){
    return SyncStorage.init();
  }

  set(key: string, obj: any){
    SyncStorage.set(key, obj);
  }

  get(key: string): any{
    return SyncStorage.get(key);
  }

  remove(key: string){
    SyncStorage.set(key, null);
  }
}

export const localStorage = new LocalStorage();
