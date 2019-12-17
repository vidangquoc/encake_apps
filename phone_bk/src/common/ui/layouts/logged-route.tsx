import React from 'react';
import {Route} from 'react-router-dom';
import {LoggedLayoutHoc} from './logged-layout.hoc'

function LoggedRoute(props){
  const {component: Component, ...rest} = props;

    return (
      <Route {...rest} render={matchProps => (
        <LoggedLayoutHoc>
          <Component {...matchProps} />
        </LoggedLayoutHoc>
      )} />    
    )
}

export{LoggedRoute}