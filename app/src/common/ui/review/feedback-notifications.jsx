import React, {useState} from 'react'
import PropTypes from 'prop-types';
import luckyStarImage from '../images/lucky_star.png';
import {Feedback} from './feedback';
import {AppImage, AppButton} from '../../ui';
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome';
import {faQuestionCircle} from '@fortawesome/free-solid-svg-icons';

function FeedbackNotifications(props){
  const [showLuckyStarInfo, setShowLuckyStarInfo] = useState(false);
  const [showScoreInfo, setShowScoreInfo] = useState(false);

  let numberOfRewardedLuckyStars = props.numberOfRewardedLuckyStars;
  let scoreChange = props.scoreChange;

  return (
    <Feedback 
      buttons={(<AppButton onClick={props.onFeedbackClose} size='large'>Đóng</AppButton>)}
    >
      {numberOfRewardedLuckyStars && 
        <div className='notification-item' >
          <span className='secondary'>+ {numberOfRewardedLuckyStars} ngôi sao may mắn </span>
          <AppImage src={luckyStarImage} />&nbsp;
          <FontAwesomeIcon onClick={ () => { setShowLuckyStarInfo(!showLuckyStarInfo) } } icon={faQuestionCircle} className='help' />
          {!showLuckyStarInfo &&
            <div className='help-info'>
              Ngôi sao may mắn được dùng để tăng khả năng trúng thưởng khi bạn có cơ hội nhận được huy chương. 
            </div>
          }
        </div>
      }
      {scoreChange &&
        <div className='notification-item' >
          <span className='secondary'>+ {scoreChange} điểm kinh nghiệm</span>&nbsp;
          <FontAwesomeIcon onClick={ () => { setShowScoreInfo(!showScoreInfo) } } icon={faQuestionCircle} className='help' />
          {showScoreInfo &&
            <div className='help-info' >
              Điểm kinh nghiệm đại diện trình độ của bạn. Mỗi khi bạn học, ôn tập một mục, bạn sẽ được cộng một điểm kinh nghiệm.
            </div>
          }
        </div>
      }
    </Feedback>
  )
}

FeedbackNotifications.propTypes = {
  numberOfRewardedLuckyStars: PropTypes.number,
  onFeedbackClose: PropTypes.func.isRequired,
}

export default FeedbackNotifications;
export {FeedbackNotifications};