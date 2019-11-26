import React from 'react'
import PropTypes from 'prop-types'

export default function ClickableText(props){
  
  const words = (props.text || '').split(/\s+/);
  
  return words.map( (word, i) => (
    <span key={i} onClick = {() => props.onTextClick(word)} >
      <span className='clickable'>{word}</span>
      {(i < words.length - 1) && (<span> </span>)} 
    </span>
  ));
  
}

ClickableText.propTypes = {
  text: PropTypes.string.isRequired,
  onTextClick: PropTypes.func.isRequired,
}