import {StyleSheet, Image, TouchableOpacity} from 'react-native';
import React, {useState} from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {allColor, allImage, globalStyle} from '@constants';

const SelectStar = ({onSelect, styleIcon}) => {
  const [selectStar, setSelectStar] = useState(false);
  return (
    <TouchableOpacity
      onPress={() => {
        setSelectStar(!selectStar);
        onSelect(!selectStar);
      }}>
      <Image
        resizeMode="contain"
        source={allImage.star}
        style={{
          ...globalStyle.imageSize(wp(5)),
          marginLeft: wp(1),
          tintColor: selectStar ? allColor.reviewColor : allColor.neutralTxt,
          ...styleIcon,
        }}
      />
    </TouchableOpacity>
  );
};

export default SelectStar;

const styles = StyleSheet.create({});
