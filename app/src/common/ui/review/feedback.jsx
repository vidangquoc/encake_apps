import React from 'react';
import {PropTypes} from 'prop-types';

function Feedback(props){
  
  return(
    <div id='feedback_screen'>
      <div className='feedback' >
        {props.title &&
          <div className="title">
            {props.title}
          </div>
          }
        <div className='body'>
          {props.children}
        </div>
      </div>
      {props.buttons &&
        <div className="bottom_btns">
          {props.buttons}
        </div>
       }
    </div>
  );
}

Feedback.propTypes = {
  title: PropTypes.object,
  buttons: PropTypes.object,
}

export default Feedback;
export {Feedback};