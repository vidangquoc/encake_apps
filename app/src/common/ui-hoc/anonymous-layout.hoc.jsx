import React, { useEffect } from 'react';
import {authService }from '../services/';
import {AnonymousLayout} from '../../ui';

function AnonymousLayoutHoc(props){
  
  useEffect(()=>{
    authService.requestAnonymousToken().then(token => {
      console.log(token);
    }).catch(error => {
      console.log("Error requesting anonymous token");
    })
  }, []);
  
  return <AnonymousLayout {...props} />
}

export {AnonymousLayoutHoc}