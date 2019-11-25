import React from 'react'
import PropTypes from 'prop-types';
import HtmlToJsx from '../common/html-to-jsx';
import PointExample from './point-example';
import DecoratedPointContent from './decorated-point-content';
import IllustratingImageShower from './illustrating-image-shower';
import AssertingQuestionSetter from './asserting-question-setter';

export default function ReviewSkillInterpret(props){
  
  const stage = props.stage;
  const point = props.point;
  const mainExample = point.mainExample || {};
  const showExample = props.showExample;
  const showReminding = props.showReminding;
  const pointTypes = props.pointTypes;

  function countPointSyllables(point){
    if(point.pointType === 'exp')
    {
      return 1
    }
    else
    {
      var word = point.content;
      word = word.toLowerCase();                                     
      word = word.replace(/(?:[^laeiouy]|[^laeiouy]e)$/, '');   
      word = word.replace(/^y/, '');                                 
      
      var syl = word.match(/[aeiouy]{1,2}/g);
      if(syl)
      {
          return syl.length;
      }

      return 1;
    }
  }

  return (
      
<div>
  {stage === 'asking' && 
    <div>
      { ! showReminding &&
        <div>
          <div className="section review_title">
            {point.pointType !== 'exp' && 
              <span>Đọc lớn và nhẩm nghĩa từ này</span>
            }
            {point.pointType === 'exp' &&
              <span>Đọc lớn và nhẩm nghĩa thành ngữ này</span>
            }
          </div>
          <div className="section content">
            <span><DecoratedPointContent pointContent={point.splitContent || point.content}/></span>
            {pointTypes[point.pointType] && 
              <em className="point_type">
                &nbsp; ( {pointTypes[point.pointType]} )
              </em>
            }
            {mainExample.content && 
              <div>
                <em>{mainExample.content}</em>
              </div>
            }
          </div>
        </div>
      }
      { showReminding &&
        <div className="section content">
          <PointExample point={point} onExampleClick={props.onExampleClick} />
        </div>
      }
    </div>
  }

  <AssertingQuestionSetter question={'Bạn nhớ đúng phát âm và nghĩa?'} onAssertingQuestionSet={props.onAssertingQuestionSet} />
  {stage === 'asserting' &&
    <div>
      { ! showExample &&  
        <div>
          <div className="review_title">
            Đáp án
          </div>
          {point.images && point.images.length > 0 && (
            <div className="illustrating_image_section">
              <IllustratingImageShower images={point.images} />
            </div>
          )}
          <div className="point_meaning_section content">
              {point.pronunciation && 
                <span className="pron" >/{point.pronunciation}/&nbsp;</span>
              }
              <span className="meaning" ><HtmlToJsx html={point.meaning} /></span>
          </div>
        </div>
      }
      { showExample &&
        <PointExample point={point} onExampleClick={props.onExampleClick} />
      }
    </div>
  }
  {stage === 'reinforcing' &&
    <div>
      <div className="section review_title">
        <span>Đọc lớn {countPointSyllables(point) <= 2 ? 3 : 5} lần</span>
      </div>
      <div className="section content">
        <span><DecoratedPointContent pointContent={point.splitContent || point.content}/></span>
        {point.pronunciation && 
          <div>
            <small className="pron" >/{point.pronunciation}/&nbsp;</small>
          </div>
        }
      </div>
    </div>
  }

</div>
  );

}

ReviewSkillInterpret.propTypes = {
  stage: PropTypes.string.isRequired,
  showExample: PropTypes.bool.isRequired,
  showReminding: PropTypes.bool.isRequired,
  point: PropTypes.object.isRequired,
  pointTypes: PropTypes.object.isRequired,
  onExampleClick: PropTypes.func.isRequired,
  onAssertingQuestionSet: PropTypes.func.isRequired,
}