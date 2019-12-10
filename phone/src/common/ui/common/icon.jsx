import React from 'react';
import {PropTypes} from 'prop-types';
import {IonIcon, IonSpinner} from '@ionic/react';

class Icon extends React.Component {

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
    
    let {icon, showSpinner, spinnerName, ...other} = this.props;
    
    if (showSpinner) {
      return <IonSpinner name={spinnerName}/>
    }

    return  <IonIcon icon={icon} {...other} />
  }
}

Icon.propTypes = {
  showSpinner: PropTypes.bool,
  spinnerName: PropTypes.oneOf(["bubbles", "circles", "circular", "crescent", "dots", "lines", "lines-small", undefined]),
  icon: PropTypes.object.isRequired,
}

export default Icon;