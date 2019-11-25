import React, {useRef} from 'react';
import { PropTypes } from 'prop-types';
import {AppButton} from '../';
import HtmlToJsx from '../common/html-to-jsx';
import {IonContent, IonList, IonItem, IonIcon, IonSearchbar, IonButton, IonSpinner} from '@ionic/react';
import {IonItemSliding, IonNote} from '@ionic/react';
import {add, remove, create, trash, volumeHigh} from 'ionicons/icons';
import {functionCaller} from '../../common';

function PointList(props){

  const searchedKeyRef = useRef();
  const call = functionCaller.setCallerName('point-list-ui');

  const handleSubmit = (event) => {
    event.preventDefault();
    call('search', props.onSearch, {
      searchedKey: searchedKeyRef.current.value,
    })
  }

  return (
    <IonContent id='point-list-page'>
      <form onSubmit={handleSubmit}>
        <div className='search-bar-2'>
          <div className='search-box'>
            <IonSearchbar ref={searchedKeyRef} placeholder=''/>
          </div>
          <div className='search-button'>
            <AppButton type='submit' showProgress={props.searchStage === 'searching'}>Tìm</AppButton>
          </div>
          <div className='add-point-button'>
            <IonButton onClick={()=>{ call('add-new-point', props.onAddNewPoint) }} type='button' color='secondary'>Thêm Từ</IonButton>
          </div>
        </div>
      </form>
      <IonList>
        <Points {...props} 
          onPlaySound={(sound) => { call('play-sound', props.onPlaySound, sound) }}
          onAddPointToBag={(point) => { call('add-point-to-bag', props.onAddPointToBag, point) }}
          onRemovePointFromBag={(point) => { call('remove-point-from-bag', props.onRemovePointFromBag, point) }}
          onEditPoint={(point) => { call('edit-point', props.onEditPoint, point) }}
          onDeletePoint={(point) => { call('delete-point', props.onDeletePoint, point) }}
        />
      </IonList>
      
      {props.points.length === 0 && props.searchStage === 'searched' &&
        <div className="ion-padding-start" >
          <IonNote className='no-point-note'>Không từ nào được tìm thấy</IonNote>
        </div>
      }


      {props.hasMorePoints &&
        <div className="ion-padding ion-text-center">
          <IonButton onClick={() =>{ call('load-more', props.onLoadMore) }} size='small'>Xem Thêm</IonButton>
        </div>
      }

      {props.searchStage === "loading_more" &&
        <div className="ion-padding ion-text-center">
          <IonSpinner name='crescent' />
        </div>
      }

    </IonContent>
  );
}

PointList.propTypes = {
  points: PropTypes.array.isRequired,
  pointBeingAddedToBag: PropTypes.object,
  pointBeingRemovedFromBag: PropTypes.object,
  pointTypes: PropTypes.object.isRequired,
  currentUser: PropTypes.object.isRequired,
  searchStage: PropTypes.string.isRequired, //'initial', 'searching', 'searched', 'loading_more', 'loaded_more'
  hasMorePoints: PropTypes.bool.isRequired,
  onSearch: PropTypes.func.isRequired,
  onLoadMore: PropTypes.func.isRequired,
  onPlaySound: PropTypes.func.isRequired,
  onAddPointToBag: PropTypes.func.isRequired,
  onRemovePointFromBag: PropTypes.func.isRequired,
  onEditPoint: PropTypes.func.isRequired,
  onDeletePoint: PropTypes.func.isRequired,
}

function Points(props){
  
  return props.points.map( (point, index) => {
    return (
    <IonItemSliding key={point.id}>
      <IonItem>
        <div className='point-details'>
          
          <div className="buttons">
            <AppButton onClick={() => props.onAddPointToBag(point) } 
              disabled={point.isInBag || props.pointBeingAddedToBag.id === point.id} 
              showProgress={props.pointBeingAddedToBag.id === point.id} color='secondary' 
            >
              <IonIcon icon={add} />
            </AppButton>
            <AppButton onClick={() => props.onRemovePointFromBag(point) } 
              disabled={!point.isInBag || props.pointBeingRemovedFromBag.id === point.id} 
              showProgress={props.pointBeingRemovedFromBag.id === point.id} color='secondary'
            >
              <IonIcon icon={remove} />
            </AppButton>
            <AppButton onClick={() => props.onEditPoint(point) } 
              disabled={point.addingUserId !== props.currentUser.id} color='secondary'
            >
              <IonIcon icon={create} />
            </AppButton>
            <AppButton onClick={() => props.onDeletePoint(point) } 
              disabled={point.addingUserId !== props.currentUser.id || props.pointBeingDeleted.id === point.id} 
              showProgress={props.pointBeingDeleted.id === point.id} color='warning'
            >
              <IonIcon icon={trash} />
            </AppButton>
          </div>

          <div className='point-container'>
            <div className='content-container'>
              {point.hasSound() &&
                <div className='sound-icon'>
                  <IonIcon className='icon' onClick={() =>{ props.onPlaySound(point.sound)}} icon={volumeHigh} />
                </div>
              }
              <div className='content'>
                <div>{point.content}</div>
                {point.pronunciation &&
                  <small> {point.pronunciation}</small>
                }
              </div>
            </div>                  
            
            <div className='meaning-container'>
                <div>
                  {props.pointTypes[point.pointType] &&
                    <i><small>({props.pointTypes[point.pointType]})</small>&nbsp;</i>
                  }
                  <HtmlToJsx html={point.meaning} />
                </div>
            </div>
          </div>
          
          {point.mainExample &&
            <div className='example-container'>
              {point.hasExampleSound() &&
                <div className='sound-icon' style={{float: 'left'}}>
                  <IonIcon className='icon' onClick={() => props.onPlaySound(point.mainExample.sound)} icon={volumeHigh} />
                </div>
              }
              <span className="example-content">{point.mainExample.content}</span><br/>
              <span className="example-meaning"><i >{point.mainExample.meaning}</i></span>
            </div>
          }
          
        </div>
      </IonItem>
    </IonItemSliding>
    )
  })
}

Points.propTypes={
  pointBeingAddedToBag: PropTypes.object.isRequired,
  pointBeingRemovedFromBag: PropTypes.object.isRequired,
  onAddPointToBag: PropTypes.func.isRequired,
  onRemovePointFromBag: PropTypes.func.isRequired,
  onEditPoint: PropTypes.func.isRequired,
  onDeletePoint:  PropTypes.func.isRequired,
  onPlaySound: PropTypes.func.isRequired,
}

export {PointList}

/* 
<div className='search-bar '>
  <div className='right valign-center'>
    <IonButton type='submit'>Tìm</IonButton>
    <IonButton type='button' color='secondary'>Thêm Từ</IonButton>
  </div>
  <div className='left valign-center' >
    <IonSearchbar ref={searchedKeyRef} placeholder=''/>
  </div>
</div>
<br/>
*/