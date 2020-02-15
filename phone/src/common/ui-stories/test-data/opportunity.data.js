import {Opportunity} from '../../models/opportunity';
import {BadgeType} from '../../models/badge-type';
import image from './images/lucky_star.png';

export const opportunity = Object.assign(new Opportunity() ,{
  id: 1,
  isTaken: false,
  badgeType: Object.assign(new BadgeType(), {
    badgeType: 'diligent',
    name: 'Siêng Năng Đồng',
    numberOfEffortsToGet: 40,
    //imageUrl: image,
    imageSource: image,
  }),
  nextBadgeType: Object.assign(new BadgeType(), {
    badgeType: 'diligent',
    name: 'Siêng Năng Bạc',
    numberOfEffortsToGet: 60,
    //imageUrl: image,
    imageSource: image,
  }),
  minOpportunityPossibility: 20,
  maxOpportunityPossibility: 80,
  numberOfLuckyStars: 50,
});