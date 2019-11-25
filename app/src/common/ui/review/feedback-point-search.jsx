import React, {useState} from 'react'
import PropTypes from 'prop-types';
import {IonList, IonItem, IonLabel, IonSearchbar} from '@ionic/react';
import {DecoratedPointContent} from './decorated-point-content';
import {AppButton, HtmlToJsx} from '../../ui';
import {Feedback} from './feedback';
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome';
import {faRedo} from '@fortawesome/free-solid-svg-icons';
import {feedbackPointSearchHoc} from '../../logic';

function FeedbackPointSearch(props){
  const[searchedKey, setSearchedKey] = useState(props.searchedKey);

  function handleSearch(event){
    event.preventDefault();
    props.onSearch(searchedKey);
  }

  function handleSearchedKeyChange(event){
    setSearchedKey(event.target.value);
  }

  function renderPoints(points){
    return points.map( (point, index) => {
      return(
        <IonItem key={point.id}>
            <IonLabel className="point-search-item ion-text-wrap">
              <DecoratedPointContent pointContent={point.splitContent || point.content}/>
              {point.pronunciation && 
                <span> /{point.pronunciation}</span>
              }
              / <HtmlToJsx html={point.meaning} />
              {point.mainExample &&
                <div>
                  <div>
                    <small className="secondary">
                      {point.mainExample.content}
                    </small>
                  </div>
                  <div>
                    <i className="info">
                      <small>
                        {point.mainExample.meaning}
                      </small>
                    </i>
                  </div>
                </div>
              }
            </IonLabel>
            <AppButton onClick={() => props.onResetEffectivelyReviewedTimes(point.id)}
              showProgress={props.resettingEffectivelyReviewedTimesPointId === point.id}
              color='secondary' size='medium'
            >
              <FontAwesomeIcon icon={faRedo} />
            </AppButton>
        </IonItem>
      );
    });
  }

  return (
    <div style={{paddingTop: '5px', paddingBottom: '100px'}}>
      <Feedback 
        buttons={<AppButton onClick={props.onFeedbackClose} size='large' >Đóng</AppButton>} 
        layout='center-align-x' 
      >
        <form onSubmit={handleSearch} noValidate>
          <div className='point-search-bar'>
            <div className='search-box'>
              <IonSearchbar onIonChange={handleSearchedKeyChange} value={searchedKey} placeholder=''/>
            </div>
            <div className='search-button'>
              <AppButton type='submit' showProgress={props.isSearching} >Tìm</AppButton>
            </div>
          </div>
        </form>

        {props.returnedPoints.length === 0 ?
          <h3 className='info'>
            Không tìm thấy từ.
          </h3>
        :
          <IonList>
            {renderPoints(props.returnedPoints)}
          </IonList>
        }
      </Feedback>
    </div>
  )

}

FeedbackPointSearch.propTypes = {
  returnedPoints: PropTypes.array.isRequired,
  onResetEffectivelyReviewedTimes: PropTypes.func.isRequired,
  resettingEffectivelyReviewedTimesPointId: PropTypes.number.isRequired,
  onFeedbackClose: PropTypes.func.isRequired,
  onSearch: PropTypes.func.isRequired,
  searchedKey: PropTypes.string.isRequired,
  isSearching: PropTypes.bool.isRequired,
}

const FeedbackPointSearchHoc = feedbackPointSearchHoc(FeedbackPointSearch);
export {FeedbackPointSearch, FeedbackPointSearchHoc};
export default FeedbackPointSearch;