export class AjaxErrorResponse{
  code:string = '';
  message:string = '';
  name:string = 'AjaxErrorResponse';
  status: number = 0;
  statusText: string = '';
  data: object = {};
  response: object = null;

  constructor(message = ''){
    this.message = message;
  }

  isNetworkError(){
    return /Network Error/.test(this.message);
  }

  isTimeout(){
    return this.code === 'ECONNABORTED';
  }

  isUnauthorized(){
    return this.status === 401;
  }

}