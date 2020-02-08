import React from 'react';
import {storiesOf} from '../StoriesOf';
import {View, Button} from 'react-native';
import {soundPlayerService as soundPlayer} from '../../services/sound-player/sound-player.service';
import {Sound} from '../../models/sound';

const sound1 = Object.assign({}, new Sound(), {
  id: 1,
  url: require('../test-data/sounds/doctor.mp3')
});

const sound2 = Object.assign({}, new Sound(), {
  id: 2,
  url: require('../test-data/sounds/elephant.mp3')
});

const sound3 = Object.assign({}, new Sound(), {
  id: 3,
  url: require('../test-data/sounds/hate.mp3')
});

const unExistingSound = Object.assign({}, new Sound(), {
  id: 4,
  url: 'wrong.mp3'
});

const brokenSound = Object.assign({}, new Sound(), {
  id: 5,
  url: require('../test-data/sounds/broken-sound.mp3')
});

const sounds = [sound1, sound2, sound3, unExistingSound];

storiesOf('Services', module)
.add('Sound Player', () => <SoundPlayerStory/> )

const SoundPlayerStory = () => {

  const createSounds = () => {
    soundPlayer.createSounds(sounds);
  }

  const releaseAllSounds = () => {
    soundPlayer.releaseAllSounds();
  }

  const playSound = (sound: Sound) => {
    soundPlayer.playSound(sound);
  }
  
  return (
    <View style={{width: '100%', height: '100%'}}>
      <Button onPress={createSounds} title="Create Sounds" />
      <Button onPress={() => {playSound(sound1)}} title="Play Sound 1" />
      <Button onPress={() => {playSound(sound2)}} title="Play Sound 2" />
      <Button onPress={() => {playSound(sound3)}} title="Play Sound 3" />
      <Button onPress={() => {playSound(unExistingSound)}} title="Play UnExisting Sound" />
      <Button onPress={() => {playSound(brokenSound)}} title="Play Broken Sound" />
      <Button onPress={() => {playSound(brokenSound)}} title="Play Broken Sound" />
      <Button onPress={releaseAllSounds} title="Release All Sounds" />
    </View>
  )
}

