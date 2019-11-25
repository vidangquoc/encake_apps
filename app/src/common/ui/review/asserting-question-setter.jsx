import {useEffect} from 'react'
import PropTypes from 'prop-types'

export default function AssertingQuestionSetter(props){

  useEffect(()=>{
    props.onAssertingQuestionSet(props.question);
  });

  return null;
}

AssertingQuestionSetter.propTypes = {
  question: PropTypes.string.isRequired,
  onAssertingQuestionSet: PropTypes.func.isRequired,
}