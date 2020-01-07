import store from 'store';
import {ILocalStorage} from './local-storage.interface';

class LocalStorage implements ILocalStorage{

  async init() {
    return 'ok';
  }
  
  set(key: string, obj: any){
    store.set(key, obj);
  }

  get(key: string): any{
    return store.get(key);
  }

  remove(key: string){
    store.remove(key);
  }
}

export const localStorage = new LocalStorage();
