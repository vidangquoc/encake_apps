import React, {useContext, useEffect} from 'react';
import {observer} from 'mobx-react-lite';
import {pointListScreenController} from '../../../controllers/point-list.screen.ctl';
import {PointListScreen} from './point-list.screen';

const PointListScreenHoc: React.FC = observer(({}) => {
  const ctl = useContext(pointListScreenController);

  useEffect(()=>{
    ctl.onScreenInit();
  }, [ctl]);

  return (
    <PointListScreen
      currentUser = {ctl.currentUser}
      points = {ctl.points}
      pointTypes = {ctl.pointTypes}
      pointBeingAddedToBag = {ctl.pointBeingAddedToBag}
      pointBeingRemovedFromBag = {ctl.pointBeingRemovedFromBag}
      pointBeingDeleted = {ctl.pointBeingDeleted}
      searchStage = {ctl.searchStage}
      hasMorePoints = {ctl.hasMorePoints}
      onSearch = {ctl.search}
      onLoadMore= {ctl.loadMore}
      onPlaySound= {() => {}}
      onAddPointToBag = {ctl.addPointToBag}
      onRemovePointFromBag = {ctl.removePointFromBag}
      onEditPoint= {ctl.editPoint}
      onDeletePoint= {ctl.deletePoint}
      onAddNewPoint={ctl.addNewPoint}
    />
  );
})

export {PointListScreenHoc}