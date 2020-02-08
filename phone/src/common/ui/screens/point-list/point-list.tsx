import React, {Fragment} from 'react';
import {Point} from '../../../models/point';
import {User} from '../../../models/user';
//import {Sound} from '../../../models/sound';
import {soundPlayerService as soundPlayer} from '../../../services/sound-player/sound-player.service';
import {View} from 'react-native';
import {TextNormal, TextSmall1, TextBig} from '../../common/app-texts';
import {If} from '../../common/if';
import {Button, Divider} from 'react-native-elements';
import {StyleSheet} from 'react-native';
import {Colors} from '../../styles/colors';
import {Text} from 'react-native';

interface PointListProps{
  currentUser: User,
  points: Point[],
  pointTypes: any,
  pointBeingAddedToBag?: Point,
  pointBeingRemovedFromBag?: Point,
  pointBeingDeleted?: Point,
  onAddPointToBag:(point: Point) => void,
  onRemovePointFromBag:(point: Point) => void,
  onEditPoint:(point: Point) => void,
  onDeletePoint: (point: Point) => void,
  //onPlaySound:(sound: Sound) => void,
}

export const PointList: React.FC<PointListProps> = ({
  currentUser,
  points,
  pointTypes,
  pointBeingAddedToBag,
  pointBeingRemovedFromBag,
  pointBeingDeleted,
  onAddPointToBag,
  onRemovePointFromBag,
  onEditPoint,
  onDeletePoint,
  //onPlaySound,
}) => {
  return (
    <Fragment>
      {
        points.map( (point: Point, index) => {
          return (
            <View style={style.listItem} key={point.id}>
              <View style={style.point} >
                  <If e={point.hasSound()} >
                    <SoundButton onPress={() => soundPlayer.playSound(point.sound)} />
                  </If>
                  <View>
                    <View>
                      <TextBig style={{color: Colors.secondary}}>{point.content}</TextBig>
                    </View>
                    <If e={point.pronunciation} >
                      <View style={style.pointPart} >
                        <TextSmall1>/{point.pronunciation}/</TextSmall1>
                      </View>
                    </If>
                    <View style={style.pointPart} >
                      <Text>
                        <If e={pointTypes[point.pointType]} >
                          <TextSmall1 style={{fontStyle: 'italic'}}>({pointTypes[point.pointType]}) </TextSmall1>
                        </If>
                        <TextBig>{point.meaning}</TextBig>
                      </Text>
                    </View>
                  </View>
              </View>
              
              <If e={point.mainExample}>
                <View style={style.example}>
                  <If e={point.hasExampleSound()} >
                    <SoundButton onPress={() => soundPlayer.playSound(point.mainExample.sound)} />
                  </If>
                  <View style={{flexShrink: 1}} >
                    <TextNormal style={{color: Colors.secondary}}>{point.mainExample.content}</TextNormal>
                    <TextNormal style={{paddingTop: 8}}>{point.mainExample.meaning}</TextNormal>
                  </View>
                </View>
              </If>

              <View style={style.buttons}>
                <ActionButton 
                  iconName='edit' 
                  onPress={() => onEditPoint(point)} 
                  disabled={point.addingUserId !== currentUser.id}
                />
                <ActionButton 
                  iconName='delete' 
                  onPress={() => onDeletePoint(point)}
                  disabled={point.addingUserId !== currentUser.id || pointBeingDeleted.id === point.id}
                  loading={pointBeingDeleted.id === point.id}
                  buttonColor={Colors.warning} 
                />
                <ActionButton 
                  iconName='add' 
                  onPress={() => onAddPointToBag(point)} 
                  disabled={point.isInBag || pointBeingAddedToBag.id === point.id}
                  loading={pointBeingAddedToBag.id === point.id}
                />
                <ActionButton 
                  iconName='remove' 
                  onPress={() => onRemovePointFromBag(point)} 
                  disabled={!point.isInBag || pointBeingRemovedFromBag.id === point.id} 
                  loading={pointBeingRemovedFromBag.id === point.id}
                />
              </View>

              <Divider style={style.devider} />

            </View>
            
          );
        })
      }
    </Fragment>
  );
}

const ActionButton = ({onPress, iconName, buttonColor = Colors.secondary, disabled, loading = false}) => {
  return(
    <Button
      onPress={onPress}
      buttonStyle={[style.actionButton, {backgroundColor: buttonColor}]}
      icon={{name: iconName, color: 'white'}}
      disabled = {disabled}
      loading = {loading}
    />
  )
}

const SoundButton = ({onPress}) => {
  return(
      <Button
        onPress={onPress}
        buttonStyle={style.soundButton}
        icon={{name: 'volume-up', color: Colors.primary, size: 30}}
        type='clear'
      />
  )
}

const style = StyleSheet.create({
  listItem: {
  },
  devider: {
    marginTop: 10,
    marginBottom: 10,
  },
  buttons:{
    marginTop: 10,
    display: 'flex',
    flexDirection: 'row',
  },
  point: {
    display: 'flex', 
    flexDirection: 'row', 
  },
  pointPart: {
    paddingTop: 4
  },
  example: {
    marginTop: 10,
    display: 'flex',
    flexDirection: 'row',
  },
  soundButton: {
    padding: 0,
    alignItems: 'flex-start',
    width: 44,
    height: 44,
  },
  actionButton: {
    width: 50,
    marginRight: 7,
  }
})