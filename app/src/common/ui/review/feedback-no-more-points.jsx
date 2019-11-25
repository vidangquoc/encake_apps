import React from 'react'
import PropTypes from 'prop-types';
import {AppButton} from '../../ui';
import {Feedback} from './feedback';

function FeedbackNoMorePoints(props){
  
    const forMode = props.forMode;
  
    return (
      <Feedback>
        <div id="no-points-left">
          {forMode === 'none' &&
            <div>
              Bạn không còn gì để học hay ôn tập, bạn cừ lắm!
            </div>
          }
          {(forMode === 'reviewing' || forMode === 'reviewing_early') &&
            <div>
              <div>
                Bạn không còn gì để ôn tập
              </div>
              <br/>
              <div>
                <AppButton onClick={() => props.onModeSwitch('none')} size='large' >
                  Học Bài Mới
                </AppButton>
              </div>
            </div>
          }
          {forMode === 'learning' &&
            <div>
              <div>
                Bạn không còn gì mới để học
              </div>
              <br/>
              <div>
                <AppButton onClick={() => props.onModeSwitch('none')} size='large' >
                  Ôn Tập
                </AppButton>
              </div>
            </div>
          }
        </div>
      </Feedback>
    );

}

FeedbackNoMorePoints.propTypes = {
  forMode: PropTypes.string.isRequired,
  onModeSwitch: PropTypes.func.isRequired,
  onFeedbackClose: PropTypes.func.isRequired,
}

export default FeedbackNoMorePoints;
export {FeedbackNoMorePoints};