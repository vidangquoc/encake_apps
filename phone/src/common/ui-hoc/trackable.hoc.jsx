import React from 'react';
import PropTypes from 'prop-types';
//import { utilService } from '../';

export default function trackable(WrappedComponent) {
  
  class TrackableHoc extends React.Component {

    constructor(props){
      super(props);
      this.track = this.track.bind(this);
    }

    track(event){
      
      //utilService.logAction(this.trackedAction, this.trackedData);
      
      if(this.props.onClick){
        this.props.onClick(event);
      }
    }

    render(){

      const { trackedAction, trackedData, onClick, ...rest } = this.props

      this.trackedAction = trackedAction;
      this.trackedData = trackedData;

      return <WrappedComponent onClick={this.track} {...rest} />

    }
  }

  TrackableHoc.propTypes = {
    trackedAction: PropTypes.string.isRequired,
    trackedData: PropTypes.any,
  }

  return TrackableHoc;

}