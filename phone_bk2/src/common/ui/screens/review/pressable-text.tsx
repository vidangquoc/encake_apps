import React from 'react';
import {View, StyleSheet} from 'react-native';
import {Button} from 'react-native-elements';
import {Colors} from '../../styles/colors';

interface PressableTextProps{
  text: string;
  onWordPress: (word: string) => void;
}

export const PressableText: React.FC<PressableTextProps> = ({text, onWordPress}) => {
  
  const words = (text || '').split(/\s+/);

  return (
    <View style={style.container}>
      {
        words.map( (word, i) => {
          const wordStyle: any[] = [style.word];
          if(i !== 0){
            wordStyle.push(style.wordMarginLeft);
          }
          return <Button key={i} title={word} buttonStyle={wordStyle} titleStyle={style.text} onPress = {() => onWordPress(word)} />
        })
      }
    </View>
  );
}

const style = StyleSheet.create({
  container: {
    display: 'flex',
    flexDirection: 'row',
    flexWrap: 'wrap'
  },
  word: {
    backgroundColor: Colors.light,
    minWidth: 44,
  },
  wordMarginLeft: {
    marginLeft: 2,
    marginBottom: 2
  },
  text: {
    color: Colors.secondary
  }
})
