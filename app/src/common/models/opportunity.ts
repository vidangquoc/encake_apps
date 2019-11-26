import {BadgeType} from './badge-type';

class Opportunity{
  id: number;
  isTaken: boolean;
  badgeType: BadgeType;
  nextBadgeType: BadgeType;
  minOpportunityPossibility: number;
  maxOpportunityPossibility: number;
  numberOfLuckyStars: number;

  static fromApiJson(json): Opportunity {
    if( json === null){ return null; }

    const opp = new Opportunity();
    opp.id = json.id;
    opp.isTaken = json.is_taken;
    opp.badgeType = BadgeType.fromApiJson(json.badge_type);
    opp.nextBadgeType = BadgeType.fromApiJson(json.next_badge_type);
    opp.minOpportunityPossibility = json.min_opportunity_possibility;
    opp.maxOpportunityPossibility = json.max_opportunity_possibility;
    opp.numberOfLuckyStars = json.number_of_lucky_stars;
    
    return opp;
  }
}

export {Opportunity}