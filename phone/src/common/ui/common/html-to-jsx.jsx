import React from 'react'
import {Parser as HtmlToReactParser} from 'html-to-react';
import PropTypes from 'prop-types';

export default class HtmlToJsx extends React.Component {
  render(){
    let html = this.props.html || '';
    return (new HtmlToReactParser()).parse('<span>' + html + '</span>');
  }  
}

HtmlToJsx.propTypes = {
  html: PropTypes.string,
}

export {HtmlToJsx};
