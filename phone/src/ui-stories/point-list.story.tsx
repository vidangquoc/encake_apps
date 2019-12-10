import React from 'react';
import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import {LoggedLayoutDecorator} from './decorators/decorators.deco';
import {PointList} from '../ui/point-list/point-list';
import {points, pointTypes, buildPoint, interpretParams} from './test-data/point.data';

let points_50 = [];
for(let i = 0; i < 50; i ++){
  points_50.push( buildPoint(interpretParams) );
}

let initProps = () => {
  return {
    points: points,
    pointTypes: pointTypes,
    currentUser: {},
    searchStage: 'initial',
    pointBeingAddedToBag: {},
    pointBeingRemovedFromBag: {},
    pointBeingDeleted: {},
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
};

storiesOf('Point List', module)
.addDecorator(story => LoggedLayoutDecorator(story))
.add('Default', () => {
  return <PointList {...initProps()} />
})
.add('Searching', () => {
  return <PointList {...initProps()} searchStage='searching' />
})
.add('No Point Found', () => {
  return <PointList {...initProps()} searchStage='searched' points={[]} />
})
.add('Load More Button', () => {
  return <PointList {...initProps()} hasMorePoints={true} />
})
.add('Loading More', () => {
  return <PointList {...initProps()} searchStage='loading_more' />
})
.add('Scrolling', () => {
  return <PointList {...initProps()} points={points_50} />
})
.add('Adding Point To Bag', () => {
  return <PointList {...initProps()} pointBeingAddedToBag={points[0]} />
})
.add('Removing Point From Bag', () => {
  points[0].isInBag = true;
  return <PointList {...initProps()} pointBeingRemovedFromBag={points[0]} />
})
.add('Deleting Point', () => {
  return <PointList {...initProps()} pointBeingDeleted={points[0]} />
})