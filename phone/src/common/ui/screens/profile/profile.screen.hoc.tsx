import React, {useContext, useEffect} from 'react';
import {observer} from 'mobx-react-lite';
import {profileScreenController} from './profile.screen.ctl';
import {ProfileScreen} from './profile.screen';

const ProfileScreenHoc: React.FC = observer(({}) => {
  const ctl = useContext(profileScreenController);

  useEffect(() => {
    ctl.onInit();
  }, [ctl]);

  const handleAvatarDownloadError = (e) => {
    console.log(e);
  }

  const handleAvatarCropperError = (e) => {
    console.log(e);
  }

  return (
    <ProfileScreen
      isLoading = {ctl.isLoading}
      isUpdating = {ctl.isUpdating}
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