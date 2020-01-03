import React, {useState, Fragment, useEffect} from 'react';
import {Point} from '../../../models/point';
import {DecoratedPointContent} from './decorated-point-content';
import {FeedbackContainer} from './feedback-container';
import {View, ScrollView, StyleSheet} from 'react-native';
import {AppSearchBar} from '../../common/app-search-bar';
import {ButtonNormal, ButtonBig} from '../../common/app-buttons';
import {TextBig, TextNormal, TextSmall} from '../../common/app-texts';
import {Colors} from '../../styles/colors';
import {ButtonSizes} from '../../styles/button-sizes';

interface FeedbackPointSearchProps{
  returnedPoints: Point[];
  initialSearchedKey: string;
  isSearching: boolean;
  resettingEffectivelyReviewedTimesPointId: number;
  onResetEffectivelyReviewedTimes: (pointId: number) => void;
  onFeedbackClose: () => void;
  onSearch: (searchedKey: string) => void;
}

export const FeedbackPointSearch: React.FC<FeedbackPointSearchProps> = ({
  returnedPoints,
  initialSearchedKey = '',
  isSearching,
  resettingEffectivelyReviewedTimesPointId,
  onResetEffectivelyReviewedTimes,
  onFeedbackClose,
  onSearch
}) => {
  
  const[searchInputValue, setSearchInputValue] = useState(initialSearchedKey);

  useEffect(() => {
    setSearchInputValue(initialSearchedKey);
  }, [initialSearchedKey]);

  const handleSearch = () => {
    onSearch(searchInputValue);
  }

  const handleSearchedKeyChange = (value: string) => {
    setSearchInputValue(value);
  }

  function renderPoints(points){
    return points.map( (point, index) => {
      return (
        <View key={index} style={style.listItem}>
          
          <View style={style.listItemContent}>
            <View style={style.listItemContentSection}>
              <TextNormal>
                <DecoratedPointContent splitContent={point.splitContent || point.content}/>
                {!!point.pronunciation && 
                  <TextNormal> /{point.pronunciation}/</TextNormal>
                }
                &nbsp; {point.meaning}
              </TextNormal>
            </View>
            {point.mainExample &&
              <Fragment>
                <View style={style.listItemContentSection} >
                  <TextNormal style={{color: Colors.secondary}} >
                    {point.mainExample.content}
                  </TextNormal>
                </View>
                <View style={style.listItemContentSection} >
                  <TextNormal>
                    {point.mainExample.meaning}
                  </TextNormal>
                </View>
              </Fragment>
            }
          </View>
          
          <View>
            <ButtonBig onPress={() => onResetEffectivelyReviewedTimes(point.id)}
                disabled={resettingEffectivelyReviewedTimesPointId === point.id}
                loading={resettingEffectivelyReviewedTimesPointId === point.id}
                buttonStyle={style.listItemButton}
                color={Colors.secondary}
                icon={{name: 'refresh', color: Colors.light}}
              />
          </View>

        </View>
      );
    });
  }

  return (
    <FeedbackContainer
      buttons={<ButtonBig onPress={onFeedbackClose} title='Đóng' />} 
    >
      <View style={style.container}>
        <View style={style.searchBarContainer}>
          <View style={style.searchBar}>
            <AppSearchBar value={searchInputValue} onChangeText={handleSearchedKeyChange} containerStyle={{padding: 0}} />
          </View>
          <ButtonNormal title='Tìm' buttonStyle={style.searchButton} onPress={handleSearch} disabled={isSearching} loading={isSearching} />
        </View>
        {returnedPoints.length === 0 ?
          <View style={style.pad}>
            <TextBig>
              Không tìm thấy từ.
            </TextBig>
          </View>
        :
          <ScrollView>
            <View style={style.listContainer}>
              {renderPoints(returnedPoints)}
            </View>
          </ScrollView>
        }
      </View>
    </FeedbackContainer>
  )

}

const style = StyleSheet.create({
  container: {
    width: '100%',
    height: '100%',
  },
  searchBarContainer: {
    width: '100%',
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 2,
    paddingTop: 1,
    paddingBottom: 5,
  },
  searchBar: {
    flex: 1,
    paddingRight: 2
  },
  searchButton: {
    minWidth: 50,
  },
  pad: {
    padding: 10,
  },
  listContainer: {
    paddingHorizontal: 10,
    paddingBottom: 50,    
  },
  listItem: {
    paddingVertical: 10,
    borderBottomColor: Colors.light,
    borderBottomWidth: 1,
    display: 'flex',
    flexDirection: 'row',
  },
  listItemContent: {
    flex: 1,
  },
  listItemContentSection: {
    paddingVertical: 5,
  },
  listItemButton: {
    minWidth: ButtonSizes.big,
  },
  center: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
  },
})
