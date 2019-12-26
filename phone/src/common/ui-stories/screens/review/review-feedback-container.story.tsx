import React, { Fragment } from 'react';
import {storiesOf} from '../../StoriesOf';
import {FeedbackContainer} from '../../../ui/screens/review/feedback-container';
import {ReviewPageDecorator} from '../../decorators/decorators.deco';
import {Text, Button, View} from 'react-native';

storiesOf('Review.Feedback', module)
.addDecorator(ReviewPageDecorator)
.add('Default', () => {
  return ( 
    <FeedbackContainer buttons={
      <Fragment>
        <Button title="Button 1" onPress={() => {}} />
        <Button title="Button 2" onPress={() => {}} />
      </Fragment>
    }>
      <Text>This is the feedback body</Text>
    </FeedbackContainer>
)})