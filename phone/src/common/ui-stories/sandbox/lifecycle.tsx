import React from 'react';
import { PropTypes } from 'prop-types';
  
class LifeCycle extends React.Component {

  constructor(props){
    super(props);
    console.log("Construct!");
    this.changeState = this.changeState.bind(this);
  }

  changeState(){
    this.setState({some_state: Math.random()});
  };

  render(){
    console.log("Render");
    return (
      <div style={{border: 'solid 1px pink'}}>
        <button type="button" onClick={this.changeState}>Change State</button>
        <br/>
        Recieved Prop: {this.props.val}
      </div>
    )
  }

  //is executed just before the React Component is about to mount on the DOM.
  componentWillMount(){
    console.log("Will Mount");
  }
  
  //executed after the component did mount on the dom. 
  componentDidMount(){
    console.log("Did Mount");
  }

  //tells the React that when the component receives new props or state is being updated
  shouldComponentUpdate(nextProps, nextState){
    console.log("Should Update");
    //console.log("next props");
    //console.log(nextProps);
    //console.log("next state");
    //console.log(nextState);
    
    if(nextProps.val === this.props.val){
      return false;
    }

    return true;
  }

  //is executed only after the shouldComponentUpdate returns true.
  componentWillUpdate(){
    console.log("Will Update");
  }

  //executed when the new updated component has been updated in the DOM. 
  componentDidUpdate(){
    console.log("Did Update");
  }

  //gets executed when the props have changed and is not first render. 
  componentWillReceiveProps(nextProps){
    console.log("Will Recieve Props");
  }

  //executed just before the component gets removed from the DOM.
  componentWillUnmount(){
    console.log("Will Unmount");
  }

}

LifeCycle.propTypes = {
  val: PropTypes.any,
}

export default LifeCycle;