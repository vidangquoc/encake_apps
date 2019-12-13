import React from 'react';
import { SearchBar } from 'react-native-elements';

interface AppSearchBarProps{
  placeholder?: string,
  value?: string;
  style?: any;
  containerStyle?: any;
  showLoading?: boolean;
  onChangeText?: (text: string) => void;
}

export const AppSearchBar: React.FC<AppSearchBarProps> = (props) => {
  return (
    <SearchBar {...props} lightTheme={true} />
  );
}