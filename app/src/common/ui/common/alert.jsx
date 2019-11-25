import React from 'react';
import { PropTypes } from 'prop-types';
  
class Alert extends React.Component {

  constructor(props){
    super(props);
    
    ///this.state = {
    //  show: false,
    //}
    this.hide = this.hide.bind(this);
  }

  hide(){
    //this.setState({show: false});
    if(this.props.onHide)
    {
      this.props.onHide();
    }
  }

  componentWillReceiveProps(nextProps){

    if(nextProps.showIf){
      if(this.props.duration && this.props.duration > 0){
        this.timeOutId = setTimeout( () => {
          this.hide();
        }, this.props.duration*1000);
      }
    }
  }

  componentWillUnmount(){
    clearTimeout(this.timeOutId);
  }

  render(){

    if( !this.props.showIf ){
      return null;
    }

    const alertType = this.props.alertType || 'success';
    //const showCloseButton = this.props.showCloseButton === undefined ? true : !!this.props.showCloseButton;
    const className = this.props.className || '';

    return(

<div className={"app-alert alert alert-" + alertType + " " + className} >
  <a onClick={this.hide} className="close" >&times;</a>
  {this.props.children}
</div>

    )
  }
}

Alert.propTypes = {
  showIf: PropTypes.any.isRequired,
  alertType: PropTypes.string,
  duration: PropTypes.number,
  showCloseButton: PropTypes.bool,
  onHide: PropTypes.func,
  className: PropTypes.string,
}

export default Alert;