import React from 'react';
import { storiesOf } from '@storybook/react';

import PaddingDecorator from '../decorators/padding.deco';
import LifeCycle from './lifecycle';

storiesOf('Sandbox', module)
.addDecorator(story => PaddingDecorator(story))
.add('Life Cycle', () => <LifeCycleTest/>)
;

class LifeCycleTest extends React.Component {

  constructor(props){
    super(props);
    this.state = {val: 0, exist: true}
  }

  changeVal(){
    this.setState({val: Math.random()});
  }

  changeAnotherVal()
  {
    this.setState({anotherVal: Math.random()});
  }

  destroy(){
    this.setState({exist: false});
  }

  render(){

    if(!this.state.exist)
    {
      return null;
    }

    return (
      <div>
        <LifeCycle val={this.state.val}></LifeCycle>
        <br/>
        <button onClick={()=> this.changeVal() }>
          Change Prop
        </button>
        <button onClick={()=> this.changeAnotherVal() }>
          Change Another Val
        </button>
        <button onClick={()=> this.destroy()}>
          Destroy
        </button>
      </div>
    );
  }

}
