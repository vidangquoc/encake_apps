import React from 'react';
import { PropTypes } from 'prop-types';
import Alert from './alert';
  
class InlineAlert extends React.Component {
  
  constructor(props){
    super(props);
  }

  render(){

    const {showCloseButton, className, ...otherProps} = this.props;

    return(
      <Alert {...otherProps} showCloseButton={false} className="inline-alert">
        {this.props.children}
      </Alert>
    )
  }

}

InlineAlert.propTypes = {
  showIf: PropTypes.any.isRequired,
  alertType: PropTypes.string,
  duration: PropTypes.number,
  onHide: PropTypes.func,
}

export default InlineAlert;