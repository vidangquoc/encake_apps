import React from 'react';
//import {Tooltip as ReactBootstrapTooltip, OverlayTrigger} from 'react-bootstrap';
import { PropTypes } from 'prop-types';
  
class Tooltip extends React.Component {

  hide(){
    this.refs.tooltip.hide();
  }

  show(){
    this.refs.tooltip.show();
  }

  render(){

    //var placement = this.props.placement || 'top';

    return (<span>{this.props.children}</span>);
    
    /*
    return(

      <OverlayTrigger ref='tooltip' placement={placement}
          overlay={
          <ReactBootstrapTooltip id={this.props.id} >
              {this.props.tooltip}
          </ReactBootstrapTooltip>
          }
      >
          {this.props.children}
      </OverlayTrigger>

    )
    */

  }
}

Tooltip.propTypes = {
    id: PropTypes.string,
    placement: PropTypes.string,
    tooltip: PropTypes.any,
}

export default Tooltip;