import {StyleSheet, Text, View, Image, TouchableOpacity} from 'react-native';
import React, {useState} from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {allColor, allFont, allImage, globalStyle, globalTxt} from '@constants';

const ChooseOptionInSqView = ({data = []}) => {
  const [chooseOption, setChooseOption] = useState();

  return (
    <View style={globalStyle.rowWrap}>
      {data.map((item, index) => (
        <TouchableOpacity
          onPress={() => setChooseOption(item)}
          key={index}
          style={{width: wp(30), height: wp(30), ...globalStyle.itemInCenter}}>
          <View
            style={[
              {
                backgroundColor:
                  chooseOption === item
                    ? allColor.fadedGreen
                    : allColor.inputBg,
                borderWidth: chooseOption === item ? 1 : 0,
              },
              styles.styleView,
            ]}>
            {chooseOption === item && (
              <Image
                resizeMode="contain"
                source={allImage.checkcircle}
                style={{
                  ...globalStyle.imageSize(wp(6)),
                  alignSelf: 'flex-end',
                  position: 'absolute',
                  top: hp(1),
                  right: wp(2),
                }}
              />
            )}

            <Text style={globalTxt.regular(20)}>{item}</Text>
          </View>
        </TouchableOpacity>
      ))}
    </View>
  );
};

export default ChooseOptionInSqView;

const styles = StyleSheet.create({
  styleView: {
    borderColor: allColor.secondary,
    height: wp(27),
    width: wp(27),
    borderRadius: wp(2),
    marginTop: hp(3),
    marginBottom: hp(1),
    paddingHorizontal: wp(4),
    marginLeft: wp(3),
    ...globalStyle.itemInCenter,
  },
});
