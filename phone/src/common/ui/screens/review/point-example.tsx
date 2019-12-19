import React from 'react';
import {Point} from '../../../models/point';
import {DecoratedPointContent} from './decorated-point-content';
import HtmlToJsx from '../common/html-to-jsx';
import {PressableText} from './pressable-text';

interface PointExampleProps{
  point: Point;
  onExamplePress: (text: string) => void;
}

export const PointExample: React.FC<PointExampleProps> = ({point, onExamplePress}) => {
  
  return (
 <div className='point-example'>
  <div className='part'>
    <DecoratedPointContent splitContent={point.splitContent || point.content}/>
    {point.pronunciation && <span> /{point.pronunciation}</span>}
    / <HtmlToJsx html={point.meaning} />
  </div>
  {point.mainExample &&
    <div>
      <div className='part'>
        <small>
          <PressableText text={point.mainExample.content} onTextPress={onExamplePress} />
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
