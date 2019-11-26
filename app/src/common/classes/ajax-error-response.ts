export class AjaxErrorResponse{
  code = '';
  message = '';
  name = 'AjaxErrorResponse';
  status = 0;
  statusText = '';
  data = {};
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