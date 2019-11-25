import React from 'react';
//import { trackableHoc } from '../../logic/ui-hoc';

class TrackedLinkButton extends React.Component {
  
  constructor(props){
    super(props);
    this.originalOnClick = props.onClick;
    this.handleClick = this.handleClick.bind(this);
  }

  handleClick(event){
    event.preventDefault();
    if( this.props.onClick ){
      this.props.onClick(event);
    }
    return false;
  }

  render(){
    let {onClick, ...rest} = this.props;
    return (
      <a onClick={this.handleClick} {...rest} >
        {this.props.children}
      </a>
    );
  }
}

//export default trackableHoc(TrackedLinkButton);

export default TrackedLinkButton;