import React from 'react';
import { storiesOf } from '@storybook/react';
import { action } from '@storybook/addon-actions';

//import PaddingDecorator from '../decorators/padding.deco';
import Alert from '../../ui/common/alert';
import InlineAlert from '../../ui/common/inline-alert';

storiesOf('Common', module)
.add('Alert', () => <AlertTest/> )
;

class AlertTest extends React.Component{

  constructor(props){
    super(props);
    this.state = {
      showAlert1: true,
      showAlert2: true,
      showAlert3: true,
      showAlert4: true,
      showAlert5: true,
    };
  };

  render(){
    
    return(
      <div>
        <Alert showIf={this.state.showAlert1} onHide={()=> this.setState({showAlert1: false})} >
          <strong>Alert! success</strong> <button onClick={()=> this.setState({showAlert1: false})}>Hide</button> 
        </Alert>
        <Alert showIf={this.state.showAlert2} alertType="warning" onHide={()=> this.setState({showAlert2: false})} >
          Warning <button onClick={()=> this.setState({showAlert2: false})}>Hide</button>
        </Alert>
        {/*
        <Alert showIf={this.state.showAlert3} alertType="info" onHide={()=> this.setState({showAlert3: false})} showCloseButton={false} duration={3} >
          Close in 3 seconds
        </Alert>
        <Alert showIf={this.state.showAlert4} alertType="info" onHide={()=> this.setState({showAlert4: false})} duration={3} >
          Warning! Auto hide in 3 seconds
        </Alert>
        */}
        <InlineAlert showIf={this.state.showAlert5} alertType="info" onHide={()=> this.setState({showAlert5: false})} duration={3} >
          Inline Alert! Close in 3 seconds
        </InlineAlert>
      </div>
    )
  };

}