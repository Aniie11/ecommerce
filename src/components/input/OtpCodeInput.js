import React, {useRef} from 'react';
import {View, Text, TextInput, StyleSheet} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {allColor, allFont} from '../../constants';

const OtpCodeInput = ({
  inputRef,
  onChangeText,
  onSubmitEditing,
  keyPress,
  styleInput,
  ...props
}) => {
  return (
    <View style={style.container}>
      <TextInput
        onKeyPress={keyPress}
        onSubmitEditing={onSubmitEditing}
        selectTextOnFocus
        ref={inputRef}
        keyboardType="decimal-pad"
        maxLength={1}
        style={[style.txtInputStyle, {...styleInput}]}
        onChangeText={onChangeText}
        {...props}
      />
    </View>
  );
};

export default OtpCodeInput;
const style = StyleSheet.create({
  container: {
    marginTop: hp(3),
    borderWidth: wp(0.3),
    borderRadius: wp(1),
    overflow: 'hidden',
    borderColor: allColor.btnColor,
  },
  txtInputStyle: {
    height: wp(12),
    width: wp(12),
    fontSize: wp(4.5),
    textAlign: 'center',
    fontFamily: allFont.medium,
    backgroundColor: 'white',
    opacity: 0.7,
    color: 'black',
  },
});
