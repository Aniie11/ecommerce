import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  Modal,
  ActivityIndicator,
} from 'react-native';
import React, {useState, useRef} from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {globalStyle, allColor, allFont, allImage, globalTxt} from '@constants';
import CustomButton from '@components/button/CustomButton';
import OtpCodeInput from '@components/input/OtpCodeInput';
import HeaderTop from '@components/header/HeaderTop';

const Otp = ({navigation}) => {
  const [openLoading, setOpenLoading] = useState(false);
  const [successModal, setSuccessModal] = useState(false);

  const input1 = useRef();
  const input2 = useRef();
  const input3 = useRef();
  const input4 = useRef();
  const input5 = useRef();
  const input6 = useRef();
  const [code0, setCode0] = useState('');
  const [code1, setCode1] = useState('');
  const [code2, setCode2] = useState('');
  const [code3, setCode3] = useState('');
  const [code4, setCode4] = useState('');
  const [code5, setCode5] = useState('');
  return (
    <View style={globalStyle.globalBg}>
      <HeaderTop title={'OTP'} onpressBack={() => navigation.goBack(null)} />
      <View style={globalStyle.marginH}>
        <View style={globalStyle.itemInCenter}>
          <Text style={styles.headerTxt}>Verification Code</Text>
          <Text style={styles.headerTxt1}>
            Please enter the 6-digit code{'\n'}sent to:
          </Text>
          <Text style={styles.headerTxt2}>abc@gmail.com</Text>
        </View>
        <View style={globalStyle.spaceRowItem}>
          <OtpCodeInput
            value={code0}
            inputRef={input1}
            onSubmitEditing={() => input2.current.focus()}
            onChangeText={val => {
              setCode0(val);
              if (val != '') {
                input2.current.focus();
              }
            }}
          />
          <OtpCodeInput
            keyPress={({nativeEvent}) => {
              if (nativeEvent.key === 'Backspace') {
                input1.current.focus();
              }
            }}
            inputRef={input2}
            onSubmitEditing={() => input3.current.focus()}
            onChangeText={val => {
              setCode1(val);
              if (val != '') {
                input3.current.focus();
              }
            }}
          />
          <OtpCodeInput
            keyPress={({nativeEvent}) => {
              if (nativeEvent.key === 'Backspace') {
                input2.current.focus();
              }
            }}
            inputRef={input3}
            onSubmitEditing={() => input4.current.focus()}
            onChangeText={val => {
              setCode2(val);
              if (val != '') {
                input4.current.focus();
              }
            }}
          />
          <OtpCodeInput
            keyPress={({nativeEvent}) => {
              if (nativeEvent.key === 'Backspace') {
                input3.current.focus();
              }
            }}
            inputRef={input4}
            onSubmitEditing={() => input5.current.focus()}
            onChangeText={val => {
              setCode4(val);
              if (val != '') {
                input5.current.focus();
              }
            }}
          />
          <OtpCodeInput
            keyPress={({nativeEvent}) => {
              if (nativeEvent.key === 'Backspace') {
                input4.current.focus();
              }
            }}
            inputRef={input5}
            onSubmitEditing={() => input6.current.focus()}
            onChangeText={val => {
              setCode4(val);
              if (val != '') {
                input6.current.focus();
              }
            }}
          />
          <OtpCodeInput
            keyPress={({nativeEvent}) => {
              if (nativeEvent.key === 'Backspace') {
                input5.current.focus();
              }
            }}
            inputRef={input6}
            onSubmitEditing={() => ''}
            onChangeText={val => setCode5(val)}
          />
        </View>

        <Text style={styles.styleTxt}>
          Resend Code in<Text style={{color: allColor.themeTxt}}> 0.60s</Text>
        </Text>
      </View>
      <View style={globalStyle.itemInBottom}>
        <CustomButton
          onPress={() => {
            setOpenLoading(true);
            setTimeout(() => {
              setOpenLoading(false);
              setSuccessModal(true);
              navigation.navigate('ResetPassword');
            }, 1500);
          }}
          isRectangle
          text="Verify"
        />
      </View>

      <Modal
        transparent={true}
        visible={openLoading}
        onRequestClose={() => setOpenLoading(false)}>
        <TouchableOpacity
          activeOpacity={1}
          onPress={() => setOpenLoading(false)}
          style={styles.styleModal}>
          <View style={styles.styleModal1}>
            <View style={globalStyle.itemInRow}>
              <ActivityIndicator />
              <Text style={styles.ticketTxt}>Verifying</Text>
            </View>
          </View>
        </TouchableOpacity>
      </Modal>
      <Modal
        transparent={true}
        visible={successModal}
        onRequestClose={() => setSuccessModal(false)}>
        <TouchableOpacity
          activeOpacity={1}
          onPress={() => setSuccessModal(false)}
          style={styles.styleModal}>
          <View style={styles.styleModal1}>
            <View style={globalStyle.itemInRow}>
              <Image
                resizeMode="contain"
                source={allImage.checkCircle}
                style={globalStyle.imageSize(wp(6))}
              />
              <Text style={styles.ticketTxt}>Verification Successful</Text>
            </View>
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
};

export default Otp;

const styles = StyleSheet.create({
  headerTxt: {
    color: allColor.themeTxt,
    ...globalTxt.bold(24),
    marginTop: hp(3),
  },
  headerTxt1: {
    color: allColor.primaryTxt,
    ...globalTxt.medium(22),
    textAlign: 'center',
    marginTop: hp(1),
  },
  headerTxt2: {
    color: allColor.neutralDarkTxt,
    ...globalTxt.medium(18),
    marginTop: hp(1),
  },
  styleTxt: {
    ...globalTxt.medium(16),
    textAlign: 'center',
    marginTop: hp(3),
    color: allColor.neutralDarkTxt,
  },
  styleTxt1: {color: allColor.theme},
  styleBtn: {marginTop: hp(4)},
  styleB: {alignItems: 'center', marginTop: hp(4)},
  txtB: {
    ...globalTxt.regular(),
    color: allColor.theme,
    textAlign: 'center',
    textDecorationLine: 'underline',
    marginTop: hp(0.5),
  },
  styleModal: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    ...globalStyle.itemInCenter,
  },
  styleModal1: {
    width: wp(92),
    backgroundColor: 'white',
    paddingHorizontal: wp(5),
    paddingVertical: hp(3),
    borderRadius: wp(2),
  },
  ticketTxt: {marginLeft: wp(3), ...globalTxt.regular(16)},
});
