import React from 'react';
import {ScrollView, View, Image} from 'react-native';
import {TextNormal, TextBig1} from '../../common/app-texts';
import {AppLoader} from '../../common/app-loader';
import {logService as logger} from '../../../services/log.service';
import {User} from '../../../models/user';
import {friendListStyle as style} from './friend-list.style';
import {Colors} from '../../styles/colors';
import {Icon} from 'react-native-elements';
import avatarFallbackTiny from '../../images/fallbacks/avatar/thumb.png';
import {ImageURISource} from 'react-native';

interface Props{
  isLoading: boolean;
  friends: User[];
}

const FriendListScreen: React.FC<Props> = ({
  isLoading,
  friends,
}) => {

  logger.log("RENDER: FriendListScreen");

  if(isLoading){
    return <AppLoader />
  }

  if(friends.length === 0){
    return (
      <View style={style.noFriends}>
        <TextBig1>Bạn chưa có bạn nào</TextBig1>
      </View>
    )
  }

  return (
    <ScrollView>
      <View style={style.container} >
        {
          friends.map((friend) => {
            return (
              <View key={friend.id} style={style.friendContainer} >
                {friend.avatar && friend.avatar.thumbSource ? (
                  <Image source={friend.avatar.thumbSource} style={style.avatar} />  
                ) : (
                  <Image source={avatarFallbackTiny as ImageURISource} style={style.avatar} />
                )}
                
                <View style={style.nameAndLevel} >
                  <TextNormal>{friend.lastName} {friend.middleName} {friend.firstName}</TextNormal>
                  {!!friend.level && 
                    <View style={style.level} >
                      <Icon name='star' color='#ffcf03' />
                      <TextBig1 style={{color: Colors.secondary}}>{friend.level.position}</TextBig1>
                    </View>
                  }
                </View>
              </View>
            )
          })
        }
      </View>
    </ScrollView>
  );
}

export {FriendListScreen}