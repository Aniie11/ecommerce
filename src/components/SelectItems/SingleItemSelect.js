import {StyleSheet, Text, View, Image, TouchableOpacity} from 'react-native';
import React, {useState} from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {allColor, allFont, allImage, globalStyle, globalTxt} from '@constants';

const SingleItemSelect = ({data = [], onSelect}) => {
  const [selectItems, setSelectItems] = useState();
  return (
    <View style={globalStyle.rowWrap}>
      {data.map((item, index) => (
        <TouchableOpacity
          key={index}
          onPress={() => {
            setSelectItems(item);
            onSelect(item);
          }}
          style={{
            ...styles.selectView,
            backgroundColor:
              selectItems === item ? allColor.theme : allColor.inputBg,
          }}>
          {selectItems === item && (
            <Image
              resizeMode="contain"
              source={allImage.tick}
              style={styles.tickIcon}
            />
          )}
          <Text
            style={{
              ...globalTxt.regular(14),
              color: selectItems === item ? 'white' : 'black',
            }}>
            {item}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

export default SingleItemSelect;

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
