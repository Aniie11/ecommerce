import {StyleSheet, Text, View, TextInput} from 'react-native';
import React from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {allFont, allColor, globalStyle} from '../../constants';

const InputComponent = ({
  title,
  isSecure = false,
  showTitle = true,
  isEditable,
  placeholderColor = allColor.neutral,
  placeholder,
  isRequired = false,
  txtStyle,
  inputStyle,
  ...props
}) => {
  return (
    <View>
      {showTitle && (
        <Text
          style={{
            fontFamily: allFont.regular,
            fontSize: 16,
            marginTop: hp(2),
            color: allColor.primaryTxt,
            ...txtStyle,
          }}>
          {title}
          {isRequired && <Text style={{color: 'red'}}>*</Text>}
        </Text>
      )}

      <TextInput
        multiline={true}
        editable={isEditable}
        secureTextEntry={isSecure}
        placeholderTextColor={placeholderColor}
        placeholder={placeholder}
        style={{
          ...globalStyle.txtInputStyle,
          marginTop: hp(1),
          fontFamily: allFont.regular,
          fontSize: 14,
          ...inputStyle,
        }}
        {...props}
      />
    </View>
  );
};

export default InputComponent;

const styles = StyleSheet.create({});
