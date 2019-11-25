import React from 'react';
import PropTypes from 'prop-types';
//import {IonList, IonItem} from '@ionic/react';

export default function AnswerList(props){
  
  return(
    <div className='answer-list'>
      {props.answers.map( (answer, index)=> (
        <div key={answer.id} className={'answer ' + (answer.id === props.rightAnswerId ? " right_status" : "" )}>
          {index +1}. {answer.content}
        </div>
      ))}
    </div>
  );

}

AnswerList.propTypes = {
  answers: PropTypes.array.isRequired,
  rightAnswerId: PropTypes.number.isRequired,
};