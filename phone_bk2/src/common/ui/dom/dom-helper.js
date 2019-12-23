//import $ from 'jquery';

class DomHelper {
  
  document_dimension(){
    return {
      width: this.document_width(),
      height: this.document_height(),
    }
  }

  document_width(){
    return window.innerWidth || document.documentElement.clientWidth || document.body.clientWidth;
  }

  document_height(){
    return window.innerHeight || document.documentElement.clientHeight || document.body.clientHeight;
  }

  loadImage(url, onLoad){

    let img = new Image();
        
    img.src = url;
  
    img.onload = ()=>
    {
      if(onLoad){
        onLoad()
      }
      img = null //dispose image object
    }  
  }

  onWindowResize(callback, scope=''){
    //let handler = this.debounce(callback, 200);
    scope = scope === '' ? '' : '.' + scope;
    //$(window).on('resize' + scope, handler);
  }

  offWindowResize(scope=''){
    scope = scope === '' ? '' : '.' + scope;
    //$(window).off('resize' + scope);
  }

  onDocumentClick(callback, scope=''){
    scope = scope === '' ? '' : '.' + scope;
    //$(document).on('click' + scope, callback);
  }

  offDocumentClick(scope=''){
    scope = scope === '' ? '' : '.' + scope;
    //$(document).off('click' + scope);
  }

  onDocumentScrollTo(remainingDocumentContentToViewPortHeightInPercent, scope, callback){
    
    //let handler = this.debounce(callback, 500);
    //let thresHoldPercent = remainingDocumentContentToViewPortHeightInPercent;
    
    scope = scope === '' ? '' : '.' + scope;
    scope = ".document-scroll-to" + scope;

    /*
    $(document).on('scroll' + scope, () => {
      let contentHeight = $(document).height();
      let scrolledContent = $(document).scrollTop()
      let windowHeight = $(window).height();
      let contentLeft = contentHeight - ( scrolledContent + windowHeight);
      if( (contentLeft/windowHeight)*100 < thresHoldPercent ){
        handler();
      }
    });
    */
  }

  offDocumentScrollTo(scope){
    //scope = scope === '' ? '' : '.' + scope;
    //scope = ".document-scroll-to" + scope;
    //$(document).off('scroll' + scope);
  }

  //setElementStyle(elementId, style){
  //  $('#' + elementId).css(style);
  //}

  debounce(callback, wait, context = this) {
  
    let callbackArgs = null
    let lastExecutionTime = 0;
    
    const decoratedCallback = () => callback.apply(context, callbackArgs)
    
    return () => {

      callbackArgs = arguments

      let now = this.currentTimeMilliseconds();
      if( now - lastExecutionTime > wait ){
        decoratedCallback();
        lastExecutionTime = this.currentTimeMilliseconds();
      }
    }
  }

  currentTimeMilliseconds(){
    return ( new Date() ).getTime();
  } 

}

const domHelper = new DomHelper();

export default domHelper;