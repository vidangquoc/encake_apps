import React, {useContext} from 'react';
import {Route} from 'react-router-dom';
import {AnonymousLayoutHoc} from './anonymous-layout.hoc';

function AnonymousRoute(props){
  const {component: Component, ...rest} = props;

    return (
      <Route {...rest} render={matchProps => (
        <AnonymousLayoutHoc>
          <Component {...matchProps} />
        </AnonymousLayoutHoc>
      )} />    
    )
}

export{AnonymousRoute}
