import React, {useState, useEffect, useCallback} from 'react';
import PropTypes from 'prop-types';
import {pointHttpService, reviewHttpService} from '../services/';
import {AppLoader} from '../../ui';

export default function feedbackPointSearchHoc(FeedbackPointSearch){
  
  function FeedbackPointSearchHoc(props){
    
    const [state, setState] = useState({
      isSearching: false,
      searchedKey: props.searchedKey,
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

    const searchedKey = props.searchedKey;
    useEffect(()=>{
      handleSearch(searchedKey)
    }, [searchedKey, handleSearch])
    
    function resetEffectivelyReviewedTimes(pointId){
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
      onFeedbackClose: props.onFeedbackClose,
      onResetEffectivelyReviewedTimes: resetEffectivelyReviewedTimes,
      resettingEffectivelyReviewedTimesPointId: state.resettingEffectivelyReviewedTimesPointId,
      searchedKey: state.searchedKey,
      onSearch: handleSearch,
    };

    return <FeedbackPointSearch {...passedProps} />
  }

  FeedbackPointSearchHoc.propTypes = {
    searchedKey: PropTypes.string.isRequired,
    searchedExample: PropTypes.object,
    onFeedbackClose: PropTypes.func.isRequired,
    //onSearchedKeyChange: PropTypes.func.isRequired,
  }

  return FeedbackPointSearchHoc;
}

export{feedbackPointSearchHoc}