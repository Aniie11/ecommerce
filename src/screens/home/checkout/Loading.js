import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import Preloader from './Preloader';
import LazyLoader from './LazyLoader';

const Loading = ({type = ''}) => {
  return (
    <View style={{flex: 1}}>
      {type === 'Preloader' && <Preloader />}
      {type === 'LazyLoader' && <LazyLoader />}
    </View>
  );
};

export default Loading;

const styles = StyleSheet.create({});
