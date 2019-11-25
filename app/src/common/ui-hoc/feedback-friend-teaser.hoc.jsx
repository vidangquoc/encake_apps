import React from 'react';
import PropTypes from 'prop-types';
import { friendTeaserHttpService } from '../services/';

export default function feedbackFriendTeaserHoc(FeedbackFriendTeaser){
  
  class FeedbackFriendTeaserHoc extends React.Component {
    
    constructor(props){
      super(props);
      this.state = {};
      this.onTeaserUpdate = this.onTeaserUpdate.bind(this);
    }

    componentDidMount(){
      friendTeaserHttpService.list().then( (teasers) => {
        this.setState({teasers: teasers});
      })
    }

    onTeaserUpdate(teaserId){
      friendTeaserHttpService.updateTeaserForAction(this.props.actionId, teaserId);
      this.props.onFeedbackClose();
    }

    render(){

      if( !this.state.teasers ){
        return null;
      }

      let props = {
        friendNames: this.props.friendNames,
        teasers: this.state.teasers,
        selectedTeaserId: this.state.teasers[0].id,
        onTeaserUpdate: this.onTeaserUpdate,
      };

      return <FeedbackFriendTeaser {...props} />
    }

  }

  FeedbackFriendTeaserHoc.propTypes = {
    actionId: PropTypes.number.isRequired,
    friendNames: PropTypes.array.isRequired,
    onFeedbackClose: PropTypes.func.isRequired,
  }

  return FeedbackFriendTeaserHoc;
}

export{feedbackFriendTeaserHoc}