import React, {Fragment} from 'react';

interface Props{
  e: any;
}

export const If: React.FC<Props> = ({e, children}) => {
  if(e){
    return <Fragment>{children}</Fragment>;
  }
  return (
    null
  );
}