import React from 'react';
  
export default class FlashAlert extends React.Component {

  constructor(props){
    super(props);
    
    this.state = {
      show: true,
    }

    this.hide = this.hide.bind(this);
  }

  hide(){
    this.setState({show: false});
  }

  render(){
    
    if( !this.state.show ){
      return null;
    }

    return(

<div className="app-alert alert alert-success" >
  <a onClick={this.hide} className="close" >&times;</a>
  {this.props.strong && 
    <strong>{this.props.strong} &nbsp;</strong> 
  }
  {this.props.message} 
</div>

    )
  }
}