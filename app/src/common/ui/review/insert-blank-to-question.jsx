import React from 'react'
import PropTypes from 'prop-types'
import {HtmlToJsx} from '../../ui'

export default function InsertBlankToQuestion(props){

  const answer = props.answer || '';
  const blank = "<span class='question-blank'>" + (answer !== '' ? "<span class='answer-in-blank'>" + answer + "</span>" : "") + "</span>";
        
  return (
    <HtmlToJsx html={props.question.replace('{...}', blank)} />
  );
}

InsertBlankToQuestion.propTypes = {
  question: PropTypes.string.isRequired,
  answer: PropTypes.string.isRequired,
}