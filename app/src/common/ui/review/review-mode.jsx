import React from 'react';
import PropTypes from 'prop-types';
import {AppButton} from '../../ui';

function ReviewMode(props){

  return (

<div id="mode">
  <AppButton disabled={props.mode==='learning'} color={props.mode === 'learning' ? 'light' : 'primary'} onClick={() => props.onModeSwitch('learning')} size='large'  >
    Học Mới
  </AppButton>&nbsp;
  <AppButton disabled={props.mode!=='learning'} color={props.mode !== 'learning' ? 'light' : 'primary'} onClick={() => props.onModeSwitch('reviewing')} size='large' >
    Ôn Tập
  </AppButton>
  <div style={{paddingTop: '0.2em'}}>
    Đã học <span className="secondary">{props.numberOfTotalPoints}</span> mục,
    cần ôn <span className="danger">{props.numberOfDuePoints}</span> mục
  </div>
</div>

    );
}

ReviewMode.propTypes = {
  mode: PropTypes.string.isRequired,
  numberOfTotalPoints: PropTypes.number.isRequired,
  numberOfDuePoints: PropTypes.number.isRequired,
  onModeSwitch: PropTypes.func.isRequired,
}

export {ReviewMode}