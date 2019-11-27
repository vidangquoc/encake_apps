import React from 'react'
import {SafeAreaView} from 'react-native';
import {AppErrorBoundary} from './app-error-boundary';

export const AnonymousLayout: React.FC = ({children}) => {
    return (
      <SafeAreaView>
        <AppErrorBoundary>
          {children}
        </AppErrorBoundary>
      </SafeAreaView>    
    )
}