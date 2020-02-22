import {StyleSheet} from 'react-native';

export const profileStyle = StyleSheet.create({
  container: {
    paddingBottom: 40,
  },
  nameFormGroup: {
    alignItems: 'flex-start',
  },
  avatarContainer: {
    display: 'flex',
    flexDirection: 'column',
    paddingBottom: 20
  },
  avatarLabelContainer: {
    paddingBottom: 10,
  },
  namePart: {
    flex: 1
  },
  genderContainer: {
    display: 'flex',
    flexDirection: 'column',
    paddingBottom: 10,
  },
  genderLabelContainer: {
    paddingBottom: 10,
  },
  genderErrorMessage: {
    paddingTop: 10,
  }
})