import React from 'react'
import PropTypes from 'prop-types';
import processingImage from '../images/opportunity_processing.gif';
import {AppImage, AppButton} from '../../ui';
import {Feedback} from './feedback';
import {feedbackOpportunityHoc} from '../../logic';

function FeedbackOpportunity(props){
  
  function startNumberOptions(){
    let starNumbers = props.starNumbers || [];
    
    return starNumbers.map( (number, index) => {
      return <option key={index}  value={number} >{number}</option>;
    })
  }

  const stage = props.stage;
  const opportunity = props.opportunity;
  const badgeType = opportunity.badgeType
  const nextBadgeType = opportunity.nextBadgeType;
  
  let buttons = null;
  if( stage !== 'processing'){
    buttons = (
      <div>
        {nextBadgeType && (stage === 'init' || stage === 'taking') &&
          <AppButton onClick={() => props.onOpportunityIgnored(opportunity.id)} className="feedback-button" size='large' color='light' >Bỏ Qua</AppButton>
        }
        {stage === 'init' &&
          <AppButton onClick={props.onOpportunityStartTaken} className="feedback-button" size='large' >Sử Dụng</AppButton>
        }
        {stage === 'taking' &&
          <AppButton onClick={() => props.onOpportunityTaken(opportunity.id) } className="feedback-button" size='large' >Bắt Đầu</AppButton>
        }
        {stage === 'finished' &&
          <AppButton onClick={props.onFeedbackClose} className="feedback-button" size='large' >Đóng</AppButton>
        }
      </div>    
    );
  }

    return (
<Feedback buttons={buttons} >
  {stage === 'init' &&
    <div className='opportunity-section' >
      <div>
        {badgeType.badgeType === 'warrior' &&
          <span>
            Tuyệt! Hôm nay, bạn đã học <strong>{badgeType.numberOfEffortsToGet} mục</strong> liên tục, bạn được trao cơ hội nhận huy chương
          </span>
        }
        {badgeType.badgeType === 'diligent' &&
          <span>
            Tuyệt! bạn đã học <strong>{badgeType.numberOfEffortsToGet} ngày</strong> liên tục, bạn được trao cơ hội nhận huy chương
          </span>
        }
      </div>
      <div className="ion-text-center" >
        <AppImage src={badgeType.imageUrl} /><br />
        <div className='badge-name' >
          <strong>{badgeType.name}</strong>
        </div>
      </div>
      {nextBadgeType &&
        <div>
          {badgeType.badgeType === 'warrior' &&
            <span>
              Bạn có thể bỏ qua cơ hội này để có cơ hội nhận huy chương <strong>{nextBadgeType.name}</strong>&nbsp;
              (học thêm <strong>{nextBadgeType.numberOfEffortsToGet - badgeType.numberOfEffortsToGet} mục</strong> trong hôm nay)
            </span>
          }
          {badgeType.badgeType === 'diligent' &&
            <span>
              Bạn có thể bỏ qua cơ hội này để có cơ hội nhận huy chương <strong>{nextBadgeType.name}</strong>&nbsp;
              (học thêm <strong>{nextBadgeType.numberOfEffortsToGet - badgeType.numberOfEffortsToGet} ngày</strong> liên tục)
            </span>
          }
        </div>
      }  
    </div>
  }
  {stage === 'taking' &&
    <div className="text-center opportunity-section" >
      <div>
        <strong>{badgeType.name}</strong>
      </div>
      <div>
        <AppImage src={badgeType.imageUrl} />
      </div>
      <div>
        Cơ hội trúng <strong className="secondary">{props.possibility}</strong>%
      </div>
      <div>
        Sử dụng &nbsp;
        <select onChange={props.onNumberOfUsedLuckyStarsChange} className='form-control' >
          {startNumberOptions()}
        </select> &nbsp;
        ngôi sao may mắn
        <div style={{marginTop: '0.4em'}} >
          <small><em>( Hiện bạn có {opportunity.numberOfLuckyStars} ngôi sao may mắn )</em></small>
        </div>
      </div>
    </div>
  }
  {stage === 'finished' &&
    <div className='opportunity-section'>
      <div>
        {props.isWon ?
          <span>
            Tuyệt vời! Bạn đã nhận được huy chương
          </span>
        :
          <span>
            Tiếc quá! Bạn không nhận được huy chương
          </span>
        }
      </div>
      <div className="ion-text-center">
        <AppImage src={badgeType.imageUrl} /><br />
        <div className='badge-name' >
          <strong>{badgeType.name}</strong>
        </div>
      </div>
    </div>
  }
  {stage === 'processing' &&
    <div>
      <div className="ion-text-center" >
        <AppImage src={processingImage} />
      </div>
    </div>
  }
</Feedback>  

)
  
}

FeedbackOpportunity.propTypes = {
  starNumbers: PropTypes.array.isRequired,
  possibility: PropTypes.number.isRequired,
  isWon: PropTypes.bool.isRequired,
  onNumberOfUsedLuckyStarsChange: PropTypes.func.isRequired,
  onOpportunityIgnored: PropTypes.func.isRequired,
  onOpportunityStartTaken: PropTypes.func.isRequired,
  onOpportunityTaken: PropTypes.func.isRequired,
  onFeedbackClose: PropTypes.func.isRequired,
  onFeedbackButtonsSet: PropTypes.func.isRequired,
}

const FeedbackOpportunityHoc = feedbackOpportunityHoc(FeedbackOpportunity);
export {FeedbackOpportunity, FeedbackOpportunityHoc};
export default FeedbackOpportunity;
