import React from 'react';
import PropTypes from 'prop-types';
//import { trackableHoc } from '../../logic/ui-hoc';
import {IonButton, IonSpinner, IonProgressBar} from '@ionic/react';

function TrackedButton(props){
  
  var {showSpinner, spinnerName, showProgress, ...rest} = props;
  spinnerName = spinnerName || undefined;
  
  return (
    <IonButton disabled={showSpinner || showProgress} {...rest} >
      {showSpinner &&
        <span>
          <IonSpinner name={spinnerName}></IonSpinner> &nbsp;
        </span>
      }
      <div className='app-button-container' >
        {props.children}
        {showProgress &&
          <div className='app-button-progress-bar'>
            <IonProgressBar type="indeterminate" color='light'></IonProgressBar>
          </div>
        }
      </div>
    </IonButton>
  );
}

TrackedButton.propTypes = {
  showSpinner: PropTypes.bool,
  showProgress: PropTypes.bool,
  spinnerName: PropTypes.oneOf(["bubbles", "circles", "circular", "crescent", "dots", "lines", "lines-small", undefined]),
}

//export default trackableHoc(TrackedButton);
export default TrackedButton;
export {TrackedButton as AppButton, TrackedButton}
