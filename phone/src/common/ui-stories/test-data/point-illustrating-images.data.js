import{PointImage} from '../../models/point-image';
import big1 from './images/big_lovely_boy.jpg';
import medium1 from './images/medium_lovely_boy.jpg';
import small1 from './images/small_lovely_boy.jpg';

import big2 from './images/big_lovely_doggy.jpg';
import medium2 from './images/medium_lovely_doggy.jpg';
import small2 from './images/small_lovely_doggy.jpg';

import big3 from './images/big_lovely_cat.jpg';
import medium3 from './images/medium_lovely_cat.jpg';
import small3 from './images/small_lovely_cat.jpg';

const images = [
  Object.assign( new PointImage() , {
    bigSource: big1,
    mediumSource: medium1,
    smallSource: small1,
  }),
  Object.assign( new PointImage() ,{
    bigSource: big2,
    mediumSource: medium2,
    smallSource: small2,
  }),
  Object.assign( new PointImage() ,{
    bigSource: big3,
    mediumSource: medium3,
    smallSource: small3,
  })
];

export default images;