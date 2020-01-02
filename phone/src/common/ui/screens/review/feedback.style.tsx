import {StyleSheet} from 'react-native';

export const feedbackStyle = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderColor: 'pink',
    //padding: 20,
    borderRadius: 10,
    flexWrap: 'wrap',
    maxWidth: '98%'
  },
  center: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
  },
  section: {
    padding: 10
  }
})