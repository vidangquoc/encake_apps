import React from 'react';
import {useEffect, useState} from 'react';
import { PropTypes } from 'prop-types';

function LifeCycleHooks({val}){
  console.log("Enter");

  const [stateVal, setStateVal] = useState(0);

  useEffect(() => {
    console.log("Effect No Args");
    return () => {
      console.log("Effect No Args Clean Up");
    }
  })

  useEffect(() => {
    console.log("Effect Empty Args");
    return () => {
      console.log("Effect Empty Args Clean Up");
    }
  }, [])

  useEffect(() => {
    console.log("Effect with val as arg");
    return () => {
      console.log("Effect with val as arg Clean Up");
    }
  }, [stateVal])

  return (
    <div style={{border: 'solid 1px pink'}}>
      <button type="button" onClick={() => {setStateVal( Math.random() )} }>Change State</button>
      State: {stateVal}
      <br/>
      Prop: {val}
      <br/>
      Rand: {Math.random()}
    </div>
  )

}

LifeCycleHooks.propTypes = {
  val: PropTypes.any,
}

export default LifeCycleHooks;