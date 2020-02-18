import {StyleSheet} from 'react-native';

export const friendListStyle = StyleSheet.create({
  container: {
    paddingBottom: 20,
  },
  friendContainer: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: "center",
    padding: 10,
  },
  avatar: {
    resizeMode: 'stretch',
    width: 50,
    height: 50,
    marginRight: 10,
  },
  nameAndLevel: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-start',
  },
  level: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
  },
  noFriends: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    padding: 10,
  }
})