import React, {useState} from 'react';
import {StyleSheet} from 'react-native';
import {Point} from '../../../models/point';
import {User} from '../../../models/user';
import {functionCallerService as functionCaller} from '../../../services/function-caller.service';
import {AppSearchBar} from '../../common/app-search-bar';
import {View, ScrollView} from 'react-native';
import {TextBig, TextNormal} from '../../common/app-texts';
import {ButtonNormal} from '../../common/app-buttons';
import {PointList} from './point-list';
import {If} from '../../common/if';
import {ActivityIndicator} from 'react-native';
import {Button} from 'react-native-elements';
//import HtmlToJsx from '../common/html-to-jsx';

interface PointListScreenProps{
  currentUser: User,
  points: Point[],
  pointTypes: any,
  pointBeingAddedToBag: Point,
  pointBeingRemovedFromBag: Point,
  pointBeingDeleted: Point,
  searchStage: string, //'initial', 'searching', 'searched', 'loading_more', 'loaded_more'
  hasMorePoints: boolean,
  onSearch: ({searchedKey: string}) => void,
  onLoadMore: () => void,
  //onPlaySound: () => void,
  onAddPointToBag: (point: Point) => void,
  onRemovePointFromBag: (point: Point) => void,
  onEditPoint: (point: Point) => void,
  onDeletePoint: (point: Point) => void,
  onAddNewPoint: () => void,
}

const PointListScreen: React.FC<PointListScreenProps> = ({
  currentUser,
  pointTypes,
  points,
  pointBeingAddedToBag,
  pointBeingRemovedFromBag,
  pointBeingDeleted,
  searchStage, //'initial', 'searching', 'searched', 'loading_more', 'loaded_more'
  hasMorePoints,
  onSearch,
  onLoadMore,
  //onPlaySound,
  onAddPointToBag,
  onRemovePointFromBag,
  onEditPoint,
  onDeletePoint,
  onAddNewPoint,
}) => {
  
  const call = functionCaller.setCallerName('point-list-ui');
  const [searchedKey, setSearchedKey] = useState('');

  const handleSubmit = () => {
    call('search', onSearch, {
      searchedKey: searchedKey,
    })
  }

  const handleSearchBarTextChange = (val: string) => {
    setSearchedKey(val)
  }

  return (
    <View style={style.mainContainer}>
      <View style={style.searchBarContainer}>
        <View style={style.searchBar}>
          <AppSearchBar value={searchedKey} onChangeText={handleSearchBarTextChange} containerStyle={{padding: 0}} />
        </View>
        <ButtonNormal title='Tìm' buttonStyle={style.searchButton} onPress={handleSubmit} disabled={searchStage==='searching'} loading={searchStage==='searching'} />
        {/* <ButtonNormal title='Thêm Từ' /> */}
      </View>
      <ScrollView>
        <View style={style.listContainer} >
          <PointList 
            currentUser={currentUser}
            points={points}
            pointTypes={pointTypes}
            pointBeingAddedToBag = {pointBeingAddedToBag}
            pointBeingRemovedFromBag = {pointBeingRemovedFromBag}
            pointBeingDeleted = {pointBeingDeleted}
            onAddPointToBag = {onAddPointToBag}
            onRemovePointFromBag = {onRemovePointFromBag}
            onEditPoint = {onEditPoint}
            onDeletePoint = {onDeletePoint}
            //onPlaySound = {onPlaySound}
          />
          <If e={points.length === 0 && searchStage === 'searched'} >
            <View style={style.pad}>
              <TextBig>Không từ nào được tìm thấy</TextBig>
            </View>
          </If>
          <If e={hasMorePoints && (searchStage === 'searched' || searchStage === 'loaded_more') }>
            <View style={[style.center, style.pad]} >
              <ButtonNormal onPress={() =>{ call('load-more', onLoadMore) }} title='Xem Thêm' />
            </View>
          </If>
          <If e={searchStage === "loading_more"} >
            <View style={[style.center, style.pad]} >
              <ActivityIndicator size='large' />
            </View>
          </If>
        </View>
      </ScrollView>
      <AddButton onPress={onAddNewPoint} />
    </View>
  );
}

const AddButton = ({onPress}) => {
  return(
    <Button
      onPress={onPress}
      buttonStyle={{
        position: 'absolute',
        bottom: 3,
        right: 3,
        width: 50,
        height: 50,
        borderRadius: 25,
      }}
      icon={{name: 'add', color: 'white'}}
    />
  )
}

const style = StyleSheet.create({
  mainContainer: {
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
  },
  searchBarContainer: {
    width: '100%',
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 2,
    paddingTop: 1,
  },
  searchBar: {
    flex: 1,
    paddingRight: 2
  },
  searchButton: {
    minWidth: 50,
  },
  listContainer: {
    flex: 1,
    padding: 10,
  },
  center: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
  },
  pad: {
    padding: 10,
  },
  addButton: {

  },
})

export {PointListScreen}
