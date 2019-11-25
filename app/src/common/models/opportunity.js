import {BadgeType} from './badge-type';

class Opportunity{
  constructor(properties){
    this.id = properties.id;
    this.isTaken = properties.isTaken;
    this.badgeType = properties.badgeType;
    this.nextBadgeType = properties.nextBadgeType;
    this.minOpportunityPossibility = properties.minOpportunityPossibility;
    this.maxOpportunityPossibility = properties.maxOpportunityPossibility;
    this.numberOfLuckyStars = properties.numberOfLuckyStars;
  }
}

Opportunity.fromApiJson = (json) => {
  
  if( json === null){ return null; }
  
  return new Opportunity({
    id: json.id,
    isTaken: json.is_taken,
    badgeType: BadgeType.fromApiJson(json.badge_type),
    nextBadgeType: BadgeType.fromApiJson(json.next_badge_type),
    minOpportunityPossibility: json.min_opportunity_possibility,
    maxOpportunityPossibility: json.max_opportunity_possibility,
    numberOfLuckyStars: json.number_of_lucky_stars,
  });

}

export {Opportunity}