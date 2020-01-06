import {localStorage} from './local-storage';
import dateFormat from 'dateformat';
import {authDataService} from './http/auth-data.service';

class ReviewDataStoreService {
  
  store(states, data) {
    if( this.localStorageSupported() ){
      localStorage.set(this.storageKey(), {validDate: this.formatDate(new Date()), states, reviewData: data});
    }
  }
      
  restore() {  
    return localStorage.get(this.storageKey());
  }
      
  dataAvailable() {
    
    if (this.localStorageSupported()) {
      
      const storedData = localStorage.get(this.storageKey());

      if( !storedData || !storedData.validDate || storedData.validDate !== this.formatDate( new Date() ) ||
          !storedData.reviewData.pointIds || storedData.reviewData.pointIds.length <= 0 ){
        return false;
      }

      return true;
    
    } else {
      return false;
    }
  }
      
  clear() {
    if( this.localStorageSupported() ){
      localStorage.remove( this.storageKey() );
    }
  }
      
  localStorageSupported() { 
    return true;  //localStorage.isSupported;
  }
  
  storageKey() {
    const currentUser = authDataService.currentUser;
    const userId = currentUser ? currentUser.id : ''; 
    return `review_data_of_user_${userId}`; 
  }
  
  formatDate(date){ 
    return dateFormat(date, 'mm/dd/yyyy'); 
  }

}

export const reviewDataStoreService = new ReviewDataStoreService();
