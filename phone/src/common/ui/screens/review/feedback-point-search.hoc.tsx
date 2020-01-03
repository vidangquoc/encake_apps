import React, {useState, useEffect, useCallback} from 'react';
import {pointHttpService} from '../../../services/http/point.service';
import {reviewHttpService} from '../../../services/http/review.service';
import {AppLoader} from '../../common/app-loader';
import {FeedbackPointSearch} from './feedback-point-search';

interface FeedbackPointSearchHocProps{
  initialSearchedKey?: string;
  onFeedbackClose: () => void;
}

export const FeedbackPointSearchHoc: React.FC<FeedbackPointSearchHocProps> = ({
  initialSearchedKey,
  onFeedbackClose
}) => {
  
  const [state, setState] = useState({
    isSearching: false,
    searchedKey: initialSearchedKey,
    returnedPoints: null,
    resettingEffectivelyReviewedTimesPointId: 0,
  })
  
  const handleSearch = useCallback((key) => {
    setState( (s) => {return {...s, 
      isSearching: true
    }});
    pointHttpService.searchIncludingVariations(key).then( (returnedPoints) => {
      setState( (s) => {return {...s, 
        isSearching: false,
        searchedKey: key, 
        returnedPoints: returnedPoints
      }});
    });
  }, []);

  useEffect(()=>{
    handleSearch(initialSearchedKey)
  }, [initialSearchedKey, handleSearch])
  
  const resetEffectivelyReviewedTimes = (pointId: number) => {
    setState({...state, resettingEffectivelyReviewedTimesPointId: pointId});
    reviewHttpService.resetEffectivelyReviewedTimes(pointId).then( () => {
      setState({...state, resettingEffectivelyReviewedTimesPointId: 0});
    });
  }

  if( !state.returnedPoints ){
    return <AppLoader />;
  }

  const passedProps = {
    isSearching: state.isSearching,
    returnedPoints: state.returnedPoints,
    onFeedbackClose: onFeedbackClose,
    onResetEffectivelyReviewedTimes: resetEffectivelyReviewedTimes,
    resettingEffectivelyReviewedTimesPointId: state.resettingEffectivelyReviewedTimesPointId,
    initialSearchedKey: state.searchedKey,
    onSearch: handleSearch,
  };

  return <FeedbackPointSearch {...passedProps} />
}
