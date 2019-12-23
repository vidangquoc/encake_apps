import React from 'react';

export default class Image extends React.Component {
  
  render(){
    let alt = this.props.alt || '';
    return (
      <img {...this.props} alt={alt} />
    );
  }
}

export {Image};