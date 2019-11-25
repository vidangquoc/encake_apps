import React from 'react';
import { storiesOf } from '@storybook/react';
import {
  AppDecorator,
  AnonymousLayoutDecorator,
  LoggedLayoutLayoutDecorator,
  AppColLoggedLayoutDecorator,
  AppColAnonymousLayoutDecorator,
} from './decorators/decorators.deco';

storiesOf('Decorators', module)
.addDecorator(story => AppDecorator(story))
.add('AppDecorator', () => <span>AppDecorator</span>)

storiesOf('Decorators', module)
.addDecorator(story => AnonymousLayoutDecorator(story))
.add('AnonymousLayoutDecorator', () => <span>AnonymousLayoutDecorator</span>)

storiesOf('Decorators', module)
.addDecorator(story => LoggedLayoutLayoutDecorator(story))
.add('LoggedLayoutLayoutDecorator', () => <span>LoggedLayoutLayoutDecorator</span>)

storiesOf('Decorators', module)
.addDecorator(story => AppColLoggedLayoutDecorator(story))
.add('AppColLoggedLayoutDecorator', () => <span>AppColLoggedLayoutDecorator</span>)

storiesOf('Decorators', module)
.addDecorator(story => AppColAnonymousLayoutDecorator(story))
.add('AppColAnonymousLayoutDecorator', () => <span>AppColAnonymousLayoutDecorator</span>)