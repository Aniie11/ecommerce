import HeaderWithColor from '@components/header/HeaderWithColor';
import MenuPopup from '@components/menuPopup/MenuPopup';
import {globalStyle, allColor, allFont, allImage, globalTxt} from '@constants';
import React, {useState, useRef} from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  ScrollView,
  TouchableOpacity,
  Modal,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import InputComponent from '@components/input/InputComponent';
import ToogleSwitch from '@components/toogleComponent/ToogleSwitch';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import CustomButton from '@components/button/CustomButton';

const EditPaymentInfo = ({onclickBack, onclickSave, onclickDelete}) => {
  const [selectCardType, setSelectCardType] = useState('Select');
  const [isAcknowledge, setIsAcknowledge] = useState(false);
  const [defaultddress, setDefaultddress] = useState(false);
  return (
    <View style={globalStyle.globalBg}>
      <HeaderWithColor
        onpressRightTxt={onclickBack}
        title={'Credit/Debit Card'}
        showSideImg={false}
        showRightTxt={true}
        showLeftImg={false}
        rightTxt={'Cancel'}
      />
      <KeyboardAwareScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{paddingBottom: hp(6)}}>
        <View style={globalStyle.marginH}>
          <Text style={styles.styleTxt}>Edit card details</Text>
          <MenuPopup
            title="Card Type"
            data={['abc', 'xyz', 'mno']}
            onSelect={item => setSelectCardType(item)}
            selectedValue={selectCardType}
          />
          <InputComponent title={'Card Number'} placeholder={'Card Number'} />
          <InputComponent title={'Name on card'} placeholder={'Name on card'} />
          <InputComponent
            title={'Expiration (MM/YY) '}
            placeholder={'Expiration (MM/YY) '}
          />
          <InputComponent title={'CVV '} placeholder={'CVV'} />
          <View
            style={{
              borderTopWidth: 1,
              borderColor: allColor.borderColor,
              marginTop: hp(2),
              paddingVertical: hp(2),
            }}>
            <Text style={globalTxt.normalTxt}>Save Card</Text>
            <View style={styles.toogleView}>
              <ToogleSwitch
                onSelect={item => {
                  setIsAcknowledge(item);
                }}
                title={
                  'I acknowledge that my card information is saved in my account for subsequent transactions'
                }
              />
            </View>
            <View style={styles.toogleView}>
              <ToogleSwitch
                onSelect={item => {
                  setDefaultddress(item);
                }}
                title={'Make default billing address'}
              />
            </View>
          </View>
        </View>
      </KeyboardAwareScrollView>

      <View style={globalStyle.bottomView}>
        <CustomButton
          onPress={onclickDelete}
          styleBtn={styles.styleBtn}
          text="Delete Card"
        />

        <CustomButton onPress={onclickSave} text="Save" />
      </View>
    </View>
  );
};

export default EditPaymentInfo;

const styles = StyleSheet.create({
  toogleView: {
    backgroundColor: allColor.inputBg,
    ...globalStyle.paddingV,
    borderRadius: wp(2),
    marginTop: hp(1),
  },
  styleBtn: {
    marginBottom: hp(2),
    backgroundColor: allColor.redishColor,
  },
  styleTxt: {
    color: allColor.primaryTxt,
    ...globalTxt.medium(18),
    marginTop: hp(2),
  },
});
