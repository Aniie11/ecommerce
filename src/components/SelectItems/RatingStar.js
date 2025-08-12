import {StyleSheet, Text, View, Image, TouchableOpacity} from 'react-native';
import React, {useState} from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {allColor, allFont, allImage, globalStyle, globalTxt} from '@constants';
import SelectStar from './SelectStar';

const RatingStar = ({styleIcon, styleView}) => {
  const [selectItems, setSelectItems] = useState();

  return (
    <View style={[globalStyle.rowWrap, styleView]}>
      {[...new Array(5)].map((item, index) => (
        <View key={index}>
          <SelectStar
            styleIcon={styleIcon}
            item={item}
            onSelect={item => setSelectItems(item)}
          />
        </View>
      ))}
    </View>
  );
};

export default RatingStar;

const styles = StyleSheet.create({});
