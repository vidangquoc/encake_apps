import React from 'react';
import PropTypes from 'prop-types';
import DecoratedPointContent from './decorated-point-content';
import HtmlToJsx from '../common/html-to-jsx';
import ClickableText from './clickable-text';

export default function PointExample(props) {
  
  let point = props.point;

  return (
 <div className='point-example'>
  <div className='part'>
    <DecoratedPointContent pointContent={point.splitContent || point.content}/>
    {point.pronunciation && <span> /{point.pronunciation}</span>}
    / <HtmlToJsx html={point.meaning} />
  </div>
  {point.mainExample &&
    <div>
      <div className='part'>
        <small>
          <ClickableText text={point.mainExample.content} onTextClick={props.onExampleClick} />
        </small>
      </div>
      <div className='part'>
        <i>
          {point.mainExample.meaning}
        </i>
      </div>
    </div>
  }
</div>

  );

}

PointExample.propTypes = {
  point: PropTypes.object.isRequired,
  onExampleClick: PropTypes.func.isRequired,
}