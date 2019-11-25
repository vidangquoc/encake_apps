import React from 'react';
  
export default class Layer extends React.Component {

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

  componentDidMount(){
    console.log('Component Mounted!');
  }

  render(){
    
    if( !this.state.show ){
      return null;
    }

    return(

<div className="app-layer" >
  {this.props.children} 
</div>

    )
  }
}