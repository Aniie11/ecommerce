import HeaderWithColor from '@components/header/HeaderWithColor';
import {globalStyle, allColor, allFont, allImage, globalTxt} from '@constants';
import React, {useState, useEffect} from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  ScrollView,
  TouchableOpacity,
  Keyboard,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import CustomButton from '@components/button/CustomButton';
import MenuPopup from '@components/menuPopup/MenuPopup';
import CustomTxtInput from '@components/input/CustomTxtInput';
import MyCartCard from '@components/card/MyCartCard';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import ViewWithIcon from '@components/viewStyle/ViewWithIcon';
import CustomModal from '@components/customModals/CustomModal';

const CancellationReq = ({navigation}) => {
  const [reasonModal, setReasonModal] = useState(false);
  const [selectReason, setSelectReason] = useState('Select');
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
        title={'Cancellation Request'}
      />
      <KeyboardAwareScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{paddingBottom: hp(6)}}>
        <View style={styles.borderView}>
          <Text style={{color: allColor.themeTxt, ...globalTxt.medium()}}>
            Order #2535645365226522
          </Text>
          <View style={{...globalStyle.itemInRow, marginTop: hp(2)}}>
            <View>
              <View style={styles.styleG1}>
                <View style={styles.styleG2} />
              </View>
            </View>
            <View style={{flex: 1, marginLeft: wp(3)}}>
              <MyCartCard
                styleMain={{
                  borderBottomWidth: 0,
                  paddingVertical: 0,
                }}
              />
            </View>
          </View>
        </View>
        <View style={[styles.borderView, {paddingTop: 0}]}>
          <ViewWithIcon
            onPress={() => setReasonModal(true)}
            title="Card Type"
            txt={'Select'}
            icon={allImage.down}
          />
        </View>
        <View style={[styles.borderView, {paddingTop: 0}]}>
          <CustomTxtInput
            placeholder="(Optional)"
            title={'Comments'}
            styleInput={globalStyle.inputStyleH}
          />
        </View>
      </KeyboardAwareScrollView>
      {btnVisible && (
        <View style={globalStyle.itemInBottom}>
          <CustomButton
            onPress={() => navigation.navigate('CancellationDetails')}
            text="Submit"
          />
        </View>
      )}
      <CustomModal
        styleWhiteBg={{paddingHorizontal: 0}}
        showModal={reasonModal}
        backHandler={() => setReasonModal(false)}
        onPressView={() => setReasonModal(false)}>
        <View>
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{paddingBottom: hp(3)}}>
            <Text style={styles.modalTxtS}>Please select the reason</Text>
            {[
              'Change/Combine order',
              'Delivery time is too long',
              'Duplicate order',
              'Change of Delivery Address',
              'Shipping Fees',
              'Change of mind',
              'Forgot to use voucher/promo code',
              'Decided for alternative product',
            ].map((item, index) => (
              <TouchableOpacity
                key={index}
                onPress={() => setSelectReason(index)}
                style={styles.ModalS2}>
                <View
                  style={{
                    backgroundColor:
                      selectReason === index ? allColor.theme : 'white',
                    borderWidth: selectReason === index ? 0 : 1.5,
                    borderColor: allColor.borderColor,
                    ...globalStyle.circlePanelAtWidth(wp(5)),
                    marginRight: wp(4),
                  }}
                />

                <Text style={globalTxt.regular()}>{item}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
          <CustomButton onPress={() => setReasonModal(false)} text="Confirm" />
        </View>
      </CustomModal>
    </View>
  );
};

export default CancellationReq;

const styles = StyleSheet.create({
  borderView: {
    paddingBottom: hp(1.5),
    ...globalStyle.bottomBorder,
    paddingTop: hp(2),
    paddingHorizontal: wp(4),
  },
  styleG1: {
    ...globalStyle.itemInCenter,
    ...globalStyle.circlePanelAtWidth(wp(5.5)),
    marginTop: hp(1),
    marginRight: wp(2),
    backgroundColor: 'white',
    borderWidth: 1.5,
  },
  styleG2: {
    backgroundColor: allColor.theme,
    ...globalStyle.circlePanelAtWidth(wp(3.2)),
  },
  modalTxtS: {
    textAlign: 'center',
    ...globalTxt.PoppinsSemiBold(18),
    marginBottom: hp(2),
  },
  ModalS2: {
    paddingHorizontal: wp(4),
    paddingVertical: hp(2),
    ...globalStyle.itemInRow,
  },
});
