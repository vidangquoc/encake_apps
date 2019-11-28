import {StyleSheet} from 'react-native';

export const registerStyle = StyleSheet.create({
  successNotification: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  successNotificationText: {
    padding: 10,
  },
  formPart: {
    paddingTop: 15,
  },
  namePartContainer: {
    display: "flex",
    flexDirection: 'row',
  },
  namePart: {
    flex: 1
  },
  buttonContainer: {
    marginLeft: 10,
    width: 100,
  }
})