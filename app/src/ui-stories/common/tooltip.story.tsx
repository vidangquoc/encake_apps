import React from 'react';
import { storiesOf } from '@storybook/react';

import PaddingDecorator from '../decorators/padding.deco';
import Tooltip from '../../ui/common/tooltip';

storiesOf('Common', module)
.addDecorator(story => PaddingDecorator(story))
.add('Tooltip', () => <TooltipTest/>)
;

class TooltipTest extends React.Component {

  render(){
    return (
      <div>
        <Tooltip ref='thetooltip' tooltip={<span>I hate it</span>}> 
          <button>Hover Me!</button>
        </Tooltip>
        <button onClick={()=> this.refs.thetooltip.show()}>
          Show
        </button>
        <button onClick={()=> this.refs.thetooltip.hide()}>
          Hide
        </button>
      </div>
    );
  }

}
