import React from 'react';
import {storiesOf} from './StoriesOf';
import {Text} from 'react-native';
import {
  AppRootDecorator,
  //AnonymousLayoutDecorator,
  LoggedLayoutDecorator,
  ReviewPageDecorator,
} from './decorators/decorators.deco';

storiesOf('Decorators', module)
.addDecorator(story => AppRootDecorator(story))
.add('AppRootDecorator', () => <Text>AppRootDecorator</Text>)

storiesOf('Decorators', module)
.addDecorator(story => LoggedLayoutDecorator(story))
.add('LoggedLayoutDecorator', () => <Text>LoggedLayoutDecorator</Text>)

storiesOf('Decorators', module)
.addDecorator(story => ReviewPageDecorator(story))
.add('ReviewPageDecorator', () => <Text>ReviewPageDecorator</Text>)