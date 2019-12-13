import React from 'react';
import {storiesOf} from '../StoriesOf';
import {action} from '@storybook/addon-actions';
import {LoggedLayoutDecorator} from '../decorators/decorators.deco';
import {PointListScreen} from '../../common/ui/screens/point-list/point-list.screen';
import {points, pointTypes, buildPoint, interpretParams} from '../test-data/point.data';
import {User} from '../../common/models/user';
import {Point} from '../../common/models/point';

let points_50 = [];
for(let i = 0; i < 50; i ++){
  points_50.push( buildPoint(interpretParams) );
}

const props = {
  points: points,
  pointTypes: pointTypes,
  currentUser: new User(),
  searchStage: 'initial',
  pointBeingAddedToBag: {} as Point,
  pointBeingRemovedFromBag: {} as Point,
  pointBeingDeleted: {} as Point,
  hasMorePoints: false,
  onSearch: action('Search'),
  onAddNewPoint: action("New Word Add"),
  onPlaySound: action("Sound Play"),
  onAddPointToBag: action("Point Add To Bag"),
  onRemovePointFromBag: action("Point Remove From Bag"),
  onEditPoint: action("Point Edit"),
  onDeletePoint: action("Point Delete"),
  onLoadMore: action("Loading more")
}

storiesOf('Point List', module)
.addDecorator(story => LoggedLayoutDecorator(story))
.add('Default', () => {
  return <PointListScreen {...props} />
})
.add('Searching', () => {
  return <PointListScreen {...props} searchStage='searching' />
})
.add('No Point Found', () => {
  return <PointListScreen {...props} searchStage='searched' points={[]} />
})
.add('Load More Button', () => {
  return <PointListScreen {...props} hasMorePoints={true} />
})
.add('Loading More', () => {
  return <PointListScreen {...props} searchStage='loading_more' />
})
.add('Scrolling', () => {
  return <PointListScreen {...props} points={points_50} />
})
.add('Adding Point To Bag', () => {
  return <PointListScreen {...props} pointBeingAddedToBag={points[0]} />
})
.add('Removing Point From Bag', () => {
  points[0].isInBag = true;
  return <PointListScreen {...props} pointBeingRemovedFromBag={points[0]} />
})
.add('Deleting Point', () => {
  return <PointListScreen {...props} pointBeingDeleted={points[0]} />
})