import React from 'react';
import { PropTypes } from 'prop-types';

export default class Form extends React.Component{

  constructor(props){
    
    super(props);

    this.formData = {};

    this.handleInputChange = this.handleInputChange.bind(this);
  }

  handleInputChange(event) {
    const target = event.target;
    const value = target.type === 'checkbox' ? target.checked : target.value;
    const name = target.name;
    this.formData[name] = value;
    if( this.props.onInputChange ){
      this.props.onInputChange(name, value);
    }
  }

}

Form.propTypes = {
  onInputChange: PropTypes.func
}
