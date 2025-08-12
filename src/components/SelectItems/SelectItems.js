import {StyleSheet, Text, View, Image, TouchableOpacity} from 'react-native';
import React, {useState} from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {allColor, allFont, allImage, globalStyle, globalTxt} from '@constants';

const SelectItems = ({item, onSelect}) => {
  const [selectItems, setSelectItems] = useState();

  return (
    <TouchableOpacity
      onPress={() => {
        setSelectItems(!selectItems);
        onSelect(!selectItems);
      }}
      style={{
        ...styles.selectView,
        backgroundColor: selectItems ? allColor.theme : allColor.inputBg,
      }}>
      {selectItems && (
        <Image
          resizeMode="contain"
          source={allImage.tick}
          style={styles.tickIcon}
        />
      )}
      <Text
        style={{
          ...globalTxt.regular(14),
          color: selectItems ? 'white' : 'black',
        }}>
        {item}
      </Text>
    </TouchableOpacity>
  );
};

export default SelectItems;

const styles = StyleSheet.create({
  selectView: {
    paddingHorizontal: wp(4),
    height: hp(5),
    ...globalStyle.itemInRow,
    marginTop: hp(1.5),
    marginRight: wp(3),
    borderRadius: wp(6),
  },
  tickIcon: {
    ...globalStyle.imageSize(wp(3.2)),
    marginRight: wp(2),
    tintColor: 'white',
  },
});
