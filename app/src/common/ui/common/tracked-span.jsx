import React from 'react';
//import { trackableHoc } from '../../logic/ui-hoc';

class TrackedSpan extends React.Component {
  
  render(){

    return (
      <span {...this.props} >
        {this.props.children}
      </span>

    );
  }
}


//export default trackableHoc(TrackedSpan);
export default TrackedSpan;