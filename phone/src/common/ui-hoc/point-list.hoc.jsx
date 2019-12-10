import React, {useState, useEffect} from 'react';
import {useHistory} from 'react-router';
import {authService} from '../services/';
import {pointHttpService, userHttpService} from '../services/';
import {eventManager} from '../../common/';
import {PointList} from '../../ui';
import {soundPlayerService as soundPlayer} from '../../logic/';

function PointListHoc(props){

  const itemsPerPage = 50;

  const [state, setState] = useState({
    pointTypes: {},
    points: [],
    pointBeingAddedToBag: {},
    pointBeingRemovedFromBag: {},
    pointBeingDeleted: {},
    hasMorePoints: false,
    currentUser: authService.currentUser(),
    searchedKey: '',
    page: 1,
    searchStage: 'initial',
  });
  
  useEffect(()=>{
    pointHttpService.getTypes().then(types => {
      setState((s) => { return {...s,
        pointTypes: types
      }})
    })
  }, []);

  const search = ({searchedKey}) => {
    
    setState((s) => { return {...s,
      searchStage: 'searching'
    }})

    pointHttpService.search(searchedKey, itemsPerPage, 1).then( (points) => {
      setState((s) => { return {...s,
        searchedKey: searchedKey, 
        page: 1, 
        points: points,
        hasMorePoints: (points.length < itemsPerPage ? false : true),
        searchStage: 'searched'
      }})
    })
  }

  const loadMore = () => {

    if(!state.hasMorePoints) return;

    setState((s) => { return {...s,
      searchStage: 'loading_more'
    }})

    pointHttpService.search(state.searchedKey, itemsPerPage, state.page + 1).then( (points) => {
      setState((s) => { return {...s,
        points: s.points.concat(points),
        searchStage: 'loaded_more',
        page: s.page + 1,
        hasMorePoints: (points.length < itemsPerPage ? false : true),
      }})
    })
  }

  const history = useHistory();
  const addNewPoint = () => {
    history.push('/add-point');
  }

  const addPointToBag = (point) => {

    setState((s) => { return {...s,
      pointBeingAddedToBag: point
    }})

    userHttpService.addPointToBag(point.id).then( () => {
      point.isInBag = true;
    }).catch( (error) => {
      eventManager.emitGlobal('HANDLE_AJAX_ERROR', error);
    }).finally( () => {
      setState((s) => { return {...s,
        pointBeingAddedToBag: {},
      }})
    });
  }

  const removePointFromBag = (point) => {
    
    setState((s) => { return {...s,
      pointBeingRemovedFromBag: point
    }})

    userHttpService.removePointFromBag(point.id).then( () => {
      point.isInBag = false;
    }).catch( (error) => {
      eventManager.emitGlobal('HANDLE_AJAX_ERROR', error);
    }).finally( () => {
      setState((s) => { return {...s,
        pointBeingRemovedFromBag: {}
      }})
    });
  }

  const editPoint = (point) => {
    history.push('/edit-point/' + point.id);
  }

  const deletePoint = (point) => {
    
    setState((s) => { return {...s,
      pointBeingDeleted: point
    }})
    
    pointHttpService.deletePoint(point.id).then( () => {
      setState((s) => {
        const points = s.points;
        for( var i = 0; i < points.length; i++){ 
          if ( points[i].id === point.id) {
            points.splice(i, 1); 
          }
        }
        return {...s,
          pointBeingDeleted: {},
          points: points
        }
      })
    }).catch( (error) => {
      setState((s) => { return {...s,
        pointBeingDeleted: {}
      }})
      eventManager.emitGlobal('HANDLE_AJAX_ERROR', error);
    });

  }

  const playSound = (sound) => {
    soundPlayer.playSound(sound);
  }
    
  let passedProps = {
    points: state.points,
    hasMorePoints: state.hasMorePoints,
    pointBeingAddedToBag: state.pointBeingAddedToBag,
    pointBeingRemovedFromBag: state.pointBeingRemovedFromBag,
    pointBeingDeleted: state.pointBeingDeleted,
    pointTypes: state.pointTypes,
    currentUser: state.currentUser,
    searchStage: state.searchStage,
    onSearch: search,
    onLoadMore: loadMore,
    onAddNewPoint: addNewPoint,
    onAddPointToBag: addPointToBag,
    onRemovePointFromBag: removePointFromBag,
    onEditPoint: editPoint,
    onDeletePoint: deletePoint,
    onPlaySound: playSound,
  }

  return <PointList {...passedProps} />
}

export {PointListHoc}