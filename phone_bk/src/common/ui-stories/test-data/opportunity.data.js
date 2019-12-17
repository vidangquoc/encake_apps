import { Opportunity, BadgeType  } from '../../logic/models';
import image from './images/lucky_star.png';

let opportunity = new Opportunity({
  id: 1,
  isTaken: false,
  badgeType: new BadgeType({
    badgeType: 'diligent',
    name: 'Siêng Năng Đồng',
    numberOfEffortsToGet: 40,
    imageUrl: image,
  }),
  nextBadgeType: new BadgeType({
    badgeType: 'diligent',
    name: 'Siêng Năng Bạc',
    numberOfEffortsToGet: 60,
    imageUrl: image,
  }),
  minOpportunityPossibility: 20,
  maxOpportunityPossibility: 80,
  numberOfLuckyStars: 50,
});

export default opportunity;