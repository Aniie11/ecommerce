import {StyleSheet, Text, View, Image, TouchableOpacity} from 'react-native';
import React, {useState} from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {allColor, allFont, allImage, globalStyle, globalTxt} from '@constants';
import ChooseOptions from './ChooseOptions';

const MultipleChooseOption = ({data = []}) => {
  return (
    <View style={globalStyle.rowWrap}>
      {data.map((item, index) => (
        <View key={index} style={{}}>
          <ChooseOptions
            isData={false}
            txt={item}
            onSelect={item => setSelectItems(item)}
          />
        </View>
      ))}
    </View>
  );
};

export default MultipleChooseOption;

const styles = StyleSheet.create({});
