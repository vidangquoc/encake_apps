import React from 'react';
//import { trackableHoc } from '../../logic/ui-hoc';

class TrackedLink extends React.Component {
  
  render(){

    return (
      <a {...this.props} >
        {this.props.children}
      </a>

    );
  }
}

//export default trackableHoc(TrackedLink);
export default TrackedLink;
