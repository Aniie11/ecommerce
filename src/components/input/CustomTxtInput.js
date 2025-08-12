import {StyleSheet, Text, View, TextInput} from 'react-native';
import React from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {allColor, allFont, allImage, globalStyle, globalTxt} from '@constants';

const CustomTxtInput = ({
  title,
  showTitle = true,
  styleView,
  styleInput,
  ...props
}) => {
  return (
    <View style={{marginTop: hp(2.5), ...styleView}}>
      {showTitle && <Text style={globalTxt.regular()}>{title}</Text>}
      <TextInput
        multiline={true}
        style={{
          ...globalStyle.styleBorder,
          borderRadius: wp(2),
          marginTop: hp(1),
          paddingHorizontal: wp(4),
          width: wp(92),
          height: hp(7),
          paddingVertical: hp(1),
          backgroundColor: 'white',
          ...globalTxt.regular(14),
          ...styleInput,
        }}
        {...props}
      />
    </View>
  );
};

export default CustomTxtInput;

const styles = StyleSheet.create({});
