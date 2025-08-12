import {StyleSheet, Text, View, Keyboard} from 'react-native';
import React, {useState, useEffect} from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {globalStyle, allColor, allFont, allImage} from '@constants';
import InputPassword from '@components/input/InputPassword';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import CustomButton from '@components/button/CustomButton';
import SuccessModal from '@components/customModals/SuccessModal';
import HeaderWithColor from '@components/header/HeaderWithColor';

const ChangePassword = ({navigation}) => {
  const [successModal, setSuccessModal] = useState(false);

  const [btnVisible, setBtnVisible] = useState(true);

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
      <HeaderWithColor
        onpressBack={() => navigation.goBack(null)}
        showIcons={false}
        title={'Change Password'}
      />
      <KeyboardAwareScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: hp(6),
        }}>
        <View style={globalStyle.marginH}>
          <InputPassword
            title="Enter Old Password"
            placeholder="Enter Old Password"
          />
          <InputPassword
            title="Enter New Password"
            placeholder="Enter New Password"
          />
          <InputPassword
            title="Confirm New Password"
            placeholder="Confirm New Password"
          />
        </View>
      </KeyboardAwareScrollView>

      {btnVisible && (
        <View style={globalStyle.itemInBottom}>
          <CustomButton
            onPress={() => {
              setSuccessModal(true);
              setTimeout(() => {
                setSuccessModal(false);
                navigation.navigate('Login');
              }, 1000);
            }}
            text="Save"
          />
        </View>
      )}

      <SuccessModal
        visible={successModal}
        onRequestClose={() => setSuccessModal(false)}
        txt="Password Reset"
        txt1="Successfully!"
      />
    </View>
  );
};

export default ChangePassword;

const styles = StyleSheet.create({});
