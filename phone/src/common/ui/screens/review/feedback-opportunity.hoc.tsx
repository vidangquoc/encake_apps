import React, {useState} from 'react';
import {opportunityHttpService} from '../../../services/http/opportunity.service';
import {OpportunityStage, FeedbackOpportunity} from './feedback-opportunity';
import {Opportunity} from '../../../models/opportunity';

interface FeedbackOpportunityHocProps{
  opportunity: Opportunity;
  onFeedbackClose: () => void;
}

export const FeedbackOpportunityHoc: React.FC<FeedbackOpportunityHocProps> = ({
  opportunity,
  onFeedbackClose
}) => {

  const [state, setState] = useState({
    numberOfUsedLuckyStars: 0,
    possibility: opportunity.minOpportunityPossibility,
    stage: 'init' as OpportunityStage,
    isWon: false,
  });

  const numberOfUsedLuckyStarsChange = (numberOfStars: number) => {
    
    let possibility = opportunity.minOpportunityPossibility + numberOfStars;
    
    if( possibility > opportunity.maxOpportunityPossibility ){
      possibility = opportunity.maxOpportunityPossibility;
    }

    setState({...state, numberOfUsedLuckyStars: numberOfStars, possibility: possibility});
  }

  const ignoreOpportunity = (opportunityId: number) => {
    opportunityHttpService.ignoreOpportunity(opportunityId);
    onFeedbackClose();
  }

  const startTakingOpportunity = () => {
    setState({...state, stage: 'taking'});
  }

  const takeOpportunity = (opportunityId: number) => {
    
    setState({...state, stage: 'processing'});
    
    //delay processing, let the user wait for excitement
    setTimeout( ()=> {
      opportunityHttpService.takeOpportunity(opportunityId, state.numberOfUsedLuckyStars).then( (isWon: boolean) => {
        setState({...state, isWon: isWon, stage: 'finished'})
      })
    }, 3000);
  }

  const calculateStarNumbers = () => {
    
    let starNumbers = [];
        
    let index = 0;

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

  if(this.props.opportunity){

    const props = {
      opportunity: opportunity,
      stage: state.stage,
      starNumbers: calculateStarNumbers(),
      possibility: state.possibility,
      isWon: state.isWon,
      onOpportunityIgnored: ignoreOpportunity,
      onOpportunityStartTaken: startTakingOpportunity,
      onOpportunityTaken: takeOpportunity,
      onFeedbackClose: onFeedbackClose,
      onNumberOfUsedLuckyStarsChange: numberOfUsedLuckyStarsChange,
    }

    return <FeedbackOpportunity {...props} />
  
  }else{
    return null;
  }

}