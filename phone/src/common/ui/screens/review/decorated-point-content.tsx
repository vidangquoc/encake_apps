import React from 'react';
import {Text, StyleSheet} from 'react-native';
import {Colors} from '../../styles/colors';
import {FontSizes} from '../../styles/font-sizes';

interface DecoratedPointContentProps{
  splitContent: string;
}

export const DecoratedPointContent: React.FC<DecoratedPointContentProps> = ({splitContent}) => {

  const groups = splitContent.split('..').map( (group) => { return group.split('.') });

  return (
    <Text>
      {groups.map((group, groupIndex) => {
        return (
          <Text key={groupIndex} >
            {group.map((item, itemIndex)=>{
              const itemStyle: any[] = [style.item];
              if(groupIndex % 2 === 0){
                itemStyle.push(style.itemOfEvenGroup);
                itemStyle.push(itemIndex % 2 === 0 ? style.evenItemOfEvenGroup : style.oddItemOfEvenGroup);
              }else{
                itemStyle.push(style.itemOfOddGroup);
                itemStyle.push( itemIndex % 2 === 0 ? style.evenItemOfOddGroup : style.oddItemOfOddGroup);
              }
              if(groupIndex === 0 && itemIndex === 0){
                itemStyle.push(style.firstItem);
              }
              return <Text key={itemIndex} style={itemStyle} >{item}</Text>
            })}
          </Text>
        )
      })}
    </Text>
  )
}  

const style = StyleSheet.create({
  firstItem: {
    marginLeft: 0,
  },
  item: {
    marginLeft: 2,
    fontWeight: 'bold',
  },
  itemOfEvenGroup: {
  },
  evenItemOfEvenGroup: {
    color: 'green',
    fontSize: FontSizes.big1
  },
  oddItemOfEvenGroup: {
    color: 'blue',
    fontSize: FontSizes.big3
  },
  itemOfOddGroup: {
  },
  evenItemOfOddGroup: {
    color: Colors.danger,
    fontSize: FontSizes.big
  },
  oddItemOfOddGroup: {
    color: Colors.dark,
    fontSize: FontSizes.big2
  }
})