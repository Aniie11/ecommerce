import {StyleSheet, Text, View, Image, TouchableOpacity} from 'react-native';
import React, {useState} from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {allColor, allFont, allImage, globalStyle, globalTxt} from '@constants';
import SelectItems from './SelectItems';

const MultipleSelect = ({data = [], onSelect}) => {
  const [selectItems, setSelectItems] = useState();
  return (
    <View style={globalStyle.rowWrap}>
      {data.map((item, index) => (
        <View key={index} style={{}}>
          <SelectItems item={item} onSelect={item => setSelectItems(item)} />
        </View>
      ))}
    </View>
  );
};

export default MultipleSelect;

const styles = StyleSheet.create({});
