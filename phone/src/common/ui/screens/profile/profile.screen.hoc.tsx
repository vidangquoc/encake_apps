import React, {useContext, useEffect} from 'react';
import {observer} from 'mobx-react-lite';
import {profileScreenController} from './profile.screen.ctl';
import {ProfileScreen} from './profile.screen';
import {appEventsService as events} from '../../../services/app-events.service';
import {Colors} from '../../styles/colors';

const ProfileScreenHoc: React.FC = observer(({}) => {
  const ctl = useContext(profileScreenController);

  useEffect(() => {
    ctl.onInit();
  }, [ctl]);

  const handleAvatarDownloadError = (e: any) => {
    events.openToast({message: 'Không thể  tải hình đại diện', color: Colors.danger });
    events.logError({error: e});
  }

  const handleAvatarCropperError = (e: any) => {
    events.logError({error: e});
  }

  return (
    <ProfileScreen
      isLoading = {ctl.isLoading}
      isUpdating = {ctl.isUpdating}
      isAvatarUploading = {ctl.isAvatarUploading}
      user = {ctl.user}
      errorMessages = {ctl.errorMessages}
      onSubmit = {ctl.handleSubmit}
      onAvatarCroppingFinish = {ctl.uploadAvatar}
      onAvatarDownloadError = {handleAvatarDownloadError}
      onAvatarCropperError = {handleAvatarCropperError}
    />
  );
})

export {ProfileScreenHoc}