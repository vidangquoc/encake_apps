import React from 'react';
import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import {LoggedLayout} from '../../common/ui';
import {Text} from 'react-native';

storiesOf('Layout.LoggedLayout', module)
.add('Default', () => (
  <LoggedLayout onIconPress={action('Icon Pressed')} onLogout={action('Log out')}>
    <Text>Main Content</Text>
  </LoggedLayout>
))