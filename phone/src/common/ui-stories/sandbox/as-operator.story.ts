//import React from 'react';
//import {storiesOf} from '../StoriesOf';

class A{
  x: number;

  y(){
    console.log(this.x);
  }
}

const b = Object.assign(new A(), {x: 10});
b.y();