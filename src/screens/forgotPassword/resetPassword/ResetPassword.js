import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  Keyboard,
} from 'react-native';
import React, {useState, useEffect} from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {globalStyle, allColor, allFont, allImage, globalTxt} from '@constants';
import CustomButton from '@components/button/CustomButton';
import InputPassword from '@components/input/InputPassword';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import SuccessModal from '@components/customModals/SuccessModal';
import HeaderTop from '@components/header/HeaderTop';

const ResetPassword = ({navigation}) => {
  const [btnVisible, setBtnVisible] = useState(true);
  const [successModal, setSuccessModal] = useState(false);

  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      'keyboardDidShow',
      () => {
        setBtnVisible(false); // or some other action
      },
    );
    const keyboardDidHideListener = Keyboard.addListener(
      'keyboardDidHide',
      () => {
        setBtnVisible(true); // or some other action
      },
    );

    return () => {
      keyboardDidHideListener.remove();
      keyboardDidShowListener.remove();
    };
  }, []);
  return (
    <View style={globalStyle.globalBg}>
      <HeaderTop
        title={'Reset Password'}
        onpressBack={() => navigation.goBack(null)}
      />
      <KeyboardAwareScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{paddingBottom: hp(6)}}>
        <View style={globalStyle.marginH}>
          <Text style={styles.titleTxt}>
            Your new password must be different from the previous used password.
          </Text>
          <InputPassword title="Password" placeholder="Enter new password" />
          <InputPassword
            title="Confirm Password"
            placeholder="Confirm new Password"
          />
        </View>
      </KeyboardAwareScrollView>
      {btnVisible && (
        <View style={globalStyle.itemInBottom}>
          <CustomButton
            onPress={() => setSuccessModal(true)}
            isRectangle
            text="Reset Password"
          />
        </View>
      )}

      <SuccessModal
        onPress={() => navigation.navigate('Login')}
        visible={successModal}
        onRequestClose={() => setSuccessModal(false)}
        txt="Password!"
        txt1="Password reset was successful"
      />
    </View>
  );
};

export default ResetPassword;

const styles = StyleSheet.create({
  titleTxt: {
    color: allColor.primaryTxt,
    ...globalTxt.medium(14),
    marginTop: hp(1),
  },
});
