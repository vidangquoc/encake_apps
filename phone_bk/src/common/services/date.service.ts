class DateService{
  
  currentTimestamp(): number{ return Date.now(); }
    
  addDays(timestamp, days) {
  
    return new Date(timestamp + (days * 24*60*60*1000)).getTime();
  }

}

export const dateService = new DateService();