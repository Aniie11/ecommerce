import {StyleSheet, Text, View, Image, TouchableOpacity} from 'react-native';
import React, {useState, useRef} from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {globalStyle, allColor, allFont, allImage, globalTxt} from '@constants';
import CustomButton from '@components/button/CustomButton';
import HeaderTop from '@components/header/HeaderTop';
import InputWithIcon from '@components/input/InputWithIcon';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';

const ForgotPw = ({navigation}) => {
  return (
    <View style={globalStyle.globalBg}>
      <HeaderTop
        title={'Forgot Password'}
        onpressBack={() => navigation.goBack(null)}
      />
      <KeyboardAwareScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{paddingBottom: hp(6)}}>
        <View style={globalStyle.marginH}>
          <Text style={styles.titleTxt}>
            Enter your registered Email below to receive password reset
            instructions
          </Text>
          <InputWithIcon
            title={'Email Address'}
            placeholder="abc@gmail.com"
            icon={allImage.email}
            showVerify={true}
          />
        </View>
      </KeyboardAwareScrollView>
      <View style={globalStyle.itemInBottom}>
        <CustomButton
          onPress={() => navigation.navigate('Otp')}
          isRectangle
          text="Request OTP"
        />
        <Text
          onPress={() => navigation.navigate('Login')}
          style={styles.bottomTxt}>
          Back to Login
        </Text>
      </View>
    </View>
  );
};

export default ForgotPw;

const styles = StyleSheet.create({
  titleTxt: {
    color: allColor.primaryTxt,
    ...globalTxt.medium(14),
    marginTop: hp(1),
  },
  bottomTxt: {
    color: allColor.themeTxt,
    ...globalTxt.medium(),
    textAlign: 'center',
    textDecorationLine: 'underline',
    marginTop: hp(2),
  },
});
