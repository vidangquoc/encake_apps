import React from 'react';

export default class AppForm extends React.Component{

  constructor(props){
    
    super(props);

    this.handleKeyUp = this.handleKeyUp.bind(this);
  }

  render(){
    const {onKeyUp, ...others} = this.props;

    return (
      <form onKeyUp={this.handleKeyUp} {...others} >
        {this.props.children}
      </form>
    );
  }

  handleKeyUp(event){
    if (event.key === 'Enter') {
      if(this.props.onSubmit){
        this.props.onSubmit(event);
      }
    }

    if(this.props.onKeyUp){
      this.props.onKeyUp(event);
    }
  }

}

export {AppForm}