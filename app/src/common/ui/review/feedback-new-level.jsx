import React from 'react'
import PropTypes from 'prop-types';
import {AppButton} from '../../ui';
import {Feedback} from './feedback';

function FeedbackNewLevel(props){
  return( 
    <Feedback 
      title={<span>Tuyệt! Bạn đã lên cấp</span>} 
      buttons={
        <AppButton onClick={props.onFeedbackClose} size='large' >Đóng</AppButton>
      } 
    >
      <div id='new-level-number' >
        <h2>
          {props.newLevel.position}
        </h2>
      </div>
    </Feedback>
  )
}

FeedbackNewLevel.propTypes = {
  newLevel: PropTypes.object.isRequired,
  onFeedbackClose: PropTypes.func.isRequired,
}

export default FeedbackNewLevel;
export {FeedbackNewLevel};