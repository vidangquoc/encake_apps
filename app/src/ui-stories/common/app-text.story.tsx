import React from 'react';
import {storiesOf} from '@storybook/react';
import {AppText} from '../../common/ui';

storiesOf('Common.AppText', module)
.add('Default', () => {
  return (
    <AppText>
      Default Font Size
    </AppText>
  )
})