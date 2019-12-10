import React from 'react';
import {storiesOf} from '@storybook/react';
import {IonPage, IonContent, IonButton} from '@ionic/react';
import {Howl} from 'howler';
import {soundPlayerService as soundPlayer} from '../../logic';

storiesOf('Sandbox', module)
.add('Howler', () => <HowlerTest/>)
;

function HowlerTest(props){

  function play(){
    const sound = new Howl({
      src: 'http://localhost:3000/api/sounds/10/1566779363.mp3',
      preload: true,
      onend: function() {
        console.log('Finished!');
      }
    })
    sound.play();
  }

  function registerSounds(){
    const sounds = [
      {url: 'http://localhost:3000/api/sounds/10/1566779363.mp3'},
      {url: 'http://localhost:3000/api/sounds/130/1566779439.mp3'}
    ]

    soundPlayer.registerSounds(sounds);
  }

  return (
    <IonPage>
    <IonContent>
      <IonButton onClick={play}>Play</IonButton><br/>
      <IonButton onClick={registerSounds}>Register Sounds</IonButton><br/>
    </IonContent>
    </IonPage>
  );

}
