import React from 'react'
import PropTypes from 'prop-types';
import HtmlToJsx from '../common/html-to-jsx';
import DecoratedPointContent from './decorated-point-content';
import AssertingQuestionSetter from './asserting-question-setter';
import PointExample from './point-example';

export default function ReviewSkillReverseInterpret(props){
  
  const stage = props.stage;
  const point = props.point;
  const showExample = props.showExample;
  const showReminding = props.showReminding;
  const pointTypes = props.pointTypes;

  return (
      
<div>
  
  {stage === 'asking' && 
    <div>
      { ! showReminding &&
        <div>
          <div className="section review_title">
            <span>Đọc lớn từ tiếng Anh của</span>
          </div>
          <div className="section content">
            <span><HtmlToJsx html={point.meaning} /></span>
            {pointTypes[point.pointType] && 
              <em className="point_type">
                &nbsp; ( {pointTypes[point.pointType]} )
              </em>
            }
          </div>
        </div>
      }
      { showReminding &&
        <div className="section content">
          {point.pronunciation &&
            <div>{point.pronunciation}</div>
          }
          <div><DecoratedPointContent pointContent={point.splitContent || point.content}/></div>
        </div>
      }
    </div>
  }

  <AssertingQuestionSetter question={'Bạn nhớ đúng phát âm và từ?'} onAssertingQuestionSet={props.onAssertingQuestionSet} />
  {stage === 'asserting' &&
    <div>
      { ! showExample &&  
        <div>
          <div className="review_title">
            Đáp án
          </div>
          <div className="section content">
            {point.pronunciation &&
              <div>{point.pronunciation}</div>
            }
            <div><DecoratedPointContent pointContent={point.splitContent || point.content}/></div>            
          </div>
        </div>
      }
      { showExample && point.mainExample &&
        <PointExample point={point} onExampleClick={props.onExampleClick} />
      }
    </div>
  }

</div>
  );
}

ReviewSkillReverseInterpret.propTypes = {
  stage: PropTypes.string.isRequired,
  showExample: PropTypes.bool.isRequired,
  showReminding: PropTypes.bool.isRequired,
  point: PropTypes.object.isRequired,
  pointTypes: PropTypes.object.isRequired,
  onExampleClick: PropTypes.func.isRequired,
  onAssertingQuestionSet: PropTypes.func.isRequired,
}