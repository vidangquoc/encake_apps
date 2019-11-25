import React from 'react';
import PropTypes from 'prop-types';
import { opportunityHttpService } from '../services/';

export default function feedbackOpportunityHoc(FeedbackOpportunity){
  
  class FeedbackOpportunityHoc extends React.Component {
    
    constructor(props){
      super(props);
      this.state = {
        stage: this.props.stage || 'init',
        possibility: this.props.opportunity ? this.props.opportunity.minOpportunityPossibility : 0,
        isWon: this.props.isWon || false,
      };
      this.numberOfUsedLuckyStars = 0;
      this.ignoreOpportunity = this.ignoreOpportunity.bind(this);
      this.startTakingOpportunity = this.startTakingOpportunity.bind(this);
      this.takeOpportunity = this.takeOpportunity.bind(this);
      this.numberOfUsedLuckyStarsChange = this.numberOfUsedLuckyStarsChange.bind(this);
    }

    numberOfUsedLuckyStarsChange(event){
      
      this.numberOfUsedLuckyStars = parseInt(event.target.value, 10);

      let possibility = 0;
      let opportunity = this.props.opportunity;

      possibility = opportunity.minOpportunityPossibility + this.numberOfUsedLuckyStars;
      if( possibility > opportunity.maxOpportunityPossibility ){
        possibility = opportunity.maxOpportunityPossibility;
      }

      this.setState({possibility: possibility});
    }

    ignoreOpportunity(opportunityId){
      opportunityHttpService.ignoreOpportunity(opportunityId);
      this.props.onFeedbackClose();
    }

    startTakingOpportunity(){
      this.setState({stage: 'taking'});
    }

    takeOpportunity(opportunityId){
      
      this.setState({stage: 'processing'});
      
      setTimeout( ()=> {
        opportunityHttpService.takeOpportunity(opportunityId, this.numberOfUsedLuckyStars).then( (isWon) => {
          this.setState({isWon: isWon, stage: 'finished'})
        })
      }, 3000);
    }

    calculateStarNumbers(){
      
      let starNumbers = [];
          
      let index = 0;

      let opportunity = this.props.opportunity;

      let maxStarNumber = opportunity.maxOpportunityPossibility - opportunity.minOpportunityPossibility;

      if (maxStarNumber > opportunity.numberOfLuckyStars) { 
        maxStarNumber = opportunity.numberOfLuckyStars; 
      }

      while (true) {
        
        let starNumber = index*10;
        
        if( starNumber > maxStarNumber ) { break; }
          
        starNumbers.push(starNumber);
        
        index += 1;
      }
        
      if (starNumbers.indexOf(maxStarNumber) === -1) {
        starNumbers.push(maxStarNumber);
      }

      return starNumbers;
    }

    render(){

      if(this.props.opportunity){

        let props = {
          opportunity: this.props.opportunity,
          stage: this.state.stage,
          starNumbers: this.calculateStarNumbers(),
          possibility: this.state.possibility,
          isWon: this.state.isWon,
          onOpportunityIgnored: this.ignoreOpportunity,
          onOpportunityStartTaken: this.startTakingOpportunity,
          onOpportunityTaken: this.takeOpportunity,
          onFeedbackClose: this.props.onFeedbackClose,
          onFeedbackButtonsSet: this.props.onFeedbackButtonsSet,
          onNumberOfUsedLuckyStarsChange: this.numberOfUsedLuckyStarsChange,
        }

        return <FeedbackOpportunity {...props} />
      
      }else{
        return null;
      }
    }
  
  }

  FeedbackOpportunityHoc.propTypes = {
    opportunity: PropTypes.object.isRequired,
    onFeedbackClose: PropTypes.func.isRequired,
  }

  return FeedbackOpportunityHoc;
}

export {feedbackOpportunityHoc}