import React from 'react';
//import { authService } from '../services/';
import { reviewHttpService } from '../services/';

export default function testHoc(Test){

  class TestHoc extends React.Component {
  
    componentDidMount(){

      reviewHttpService.process(null, {}).then((result) => {
        console.log(result);
      });

    }

    render(){
      return <Test/>
    }
  
  }

  return TestHoc;

}