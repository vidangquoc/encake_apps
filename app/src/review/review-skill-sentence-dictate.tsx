import React from 'react'
import PropTypes from 'prop-types';
import PointExample from './point-example';
import ClickableText from './clickable-text';

export default function ReviewSkillSentenceDictate(props){
  
  const point = props.point;
  const mainExample = point.mainExample || {};
  const showReminding = props.showReminding;

  return (
<div>
  { !showReminding && 
    <div>
      <div className="section review_title">
        Đọc lớn câu sau
      </div>
      <div className="section content">
        <ClickableText text={mainExample.content} onTextClick={props.onExampleClick} /> 
      </div>
    </div>
  }
  
  { showReminding && 
    <div className="section content" >
      <PointExample point={props.point} onExampleClick={props.onExampleClick} />
    </div>
  }
</div>
    );
}

ReviewSkillSentenceDictate.propTypes = {
  stage: PropTypes.string.isRequired,
  point: PropTypes.object.isRequired,
  showReminding: PropTypes.bool.isRequired,
  onExampleClick: PropTypes.func.isRequired,
}