import React, {useRef} from 'react';
import {storiesOf} from '@storybook/react';
import {IonPage, IonContent} from '@ionic/react';

storiesOf('Sandbox', module)
.add('Infinite Scroll', () => <InfiniteScroll/>)
;

const divStyles = {
  height: '700px',
  backgroundColor: 'red',
}

function InfiniteScroll(props){

  const contentRef = useRef();

  function onIonScrollEnd(){
    console.log( contentRef.current)
  }

  return (
    <IonPage>
    <IonContent ref={contentRef} scrollEvents={true} 
      onIonScrollEnd={onIonScrollEnd}
    >
        <div style={divStyles}>

        </div>
    </IonContent>
    </IonPage>
  );

}
