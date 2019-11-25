import React, {useState} from 'react'
import PropTypes from 'prop-types';
import {AppButton} from '../../ui';
import {Feedback} from './feedback';
import {IonList, IonItem, IonLabel, IonRadioGroup, IonRadio} from '@ionic/react';
import {feedbackFriendTeaserHoc} from '../../logic';

function FeedbackFriendTeaser(props){
  
  const [selectedTeaserId, setSelectedTeaserId] = useState(props.selectedTeaserId);
  
  function handleTeaserChange(event){
    setSelectedTeaserId(parseInt(event.target.value, 10))
  }

  function renderTeasers(teasers){
    return teasers.map( (teaser) => {
      return(
        <IonItem key={teaser.id} lines='none' >
          <IonLabel>{teaser.teasingPhase}</IonLabel>
          <IonRadio onIonSelect={handleTeaserChange} slot="start" value={teaser.id} checked={props.selectedTeaserId === teaser.id} />
        </IonItem>
      );
    });
  }

    let teasers = props.teasers;

    return (
      <Feedback 
        title={(<span>Bạn vượt qua <strong>{props.friendNames.join(', ')}</strong>. Chọc quê bằng cách.</span>)}  
        buttons={(
          <AppButton onClick={() => props.onTeaserUpdate(selectedTeaserId) } size='large'>Chọc Quê</AppButton>
        )}
      >
        <div>
          <IonList>
            <IonRadioGroup>
              {renderTeasers(teasers, selectedTeaserId)}
            </IonRadioGroup>
          </IonList>
        </div>
      </Feedback>
    )
}

FeedbackFriendTeaser.propTypes = {
  friendNames: PropTypes.array.isRequired,
  teasers: PropTypes.array.isRequired,
  selectedTeaserId: PropTypes.number.isRequired,
  onTeaserUpdate: PropTypes.func.isRequired,
}

const FeedbackFriendTeaserHoc = feedbackFriendTeaserHoc(FeedbackFriendTeaser);
export {FeedbackFriendTeaser, FeedbackFriendTeaserHoc};
export default FeedbackFriendTeaser;