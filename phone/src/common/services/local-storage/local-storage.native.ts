import SyncStorage from 'sync-storage';
import {LocalStorageInterface} from './local-storage-interface';

class LocalStorage implements LocalStorageInterface{

  constructor(){
    SyncStorage.init().then((data) => {
      console.log('AsyncStorage is ready!', data)    
    }).catch(e => {
      throw e;
    })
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
