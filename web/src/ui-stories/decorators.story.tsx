import React from 'react';
import { storiesOf } from '@storybook/react';
import {
  AppRootDecorator,
  //AnonymousLayoutDecorator,
  LoggedLayoutDecorator,
  ReviewPageDecorator,
} from './decorators/decorators.deco';

storiesOf('Decorators', module)
.addDecorator(story => AppRootDecorator(story))
.add('AppRootDecorator', () => <span>AppRootDecorator</span>)

storiesOf('Decorators', module)
.addDecorator(story => LoggedLayoutDecorator(story))
.add('LoggedLayoutDecorator', () => <span>LoggedLayoutDecorator</span>)

storiesOf('Decorators', module)
.addDecorator(story => ReviewPageDecorator(story))
.add('ReviewPageDecorator', () => <span>ReviewPageDecorator</span>)