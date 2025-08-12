import HeaderWithColor from '@components/header/HeaderWithColor';
import MenuPopup from '@components/menuPopup/MenuPopup';
import {globalStyle, allColor, allFont, allImage, globalTxt} from '@constants';
import React, {useState, useRef} from 'react';
import {StyleSheet, Text, View, TouchableOpacity, Image} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import InputComponent from '@components/input/InputComponent';
import ToogleSwitch from '@components/toogleComponent/ToogleSwitch';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import CustomButton from '@components/button/CustomButton';

const EditAdressInfo = ({onclickCancel, onclickSave}) => {
  const [selectRegion, setSelectRegion] = useState('Select');
  const [selectCity, setSelectCity] = useState('Select');
  const [selectArea, setSelectArea] = useState('Select');
  const [selectAddress, setSelectAddress] = useState('Select');
  const [selectDeliveryPlace, setSelectDeliveryPlace] = useState(0);
  const [defaultddress, setDefaultddress] = useState(false);
  return (
    <View style={globalStyle.globalBg}>
      <HeaderWithColor
        onpressRightTxt={onclickCancel}
        title={'Address'}
        showSideImg={false}
        showRightTxt={true}
        showLeftImg={false}
        rightTxt={'Cancel'}
      />
      <KeyboardAwareScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{paddingBottom: hp(6)}}>
        <View style={globalStyle.marginH}>
          <Text style={styles.styleTxt}>Edit Billing Address</Text>
          <InputComponent title={'Full Name'} placeholder={'Full Name'} />
          <InputComponent title={'Email'} placeholder={'Email Address'} />
          <InputComponent title={'Phone Number'} placeholder={'Phone Number'} />
          <MenuPopup
            title="Region"
            data={['abc', 'xyz', 'mno']}
            onSelect={item => setSelectRegion(item)}
            selectedValue={selectRegion}
          />
          <MenuPopup
            title="City"
            data={['abc', 'xyz', 'mno']}
            onSelect={item => setSelectCity(item)}
            selectedValue={selectCity}
          />
          <MenuPopup
            title="Area"
            data={['abc', 'xyz', 'mno']}
            onSelect={item => setSelectArea(item)}
            selectedValue={selectArea}
          />
          <MenuPopup
            title="Address"
            data={['abc', 'xyz', 'mno']}
            onSelect={item => setSelectAddress(item)}
            selectedValue={selectAddress}
          />

          <View
            style={{
              ...globalStyle.bottomBorder,
              marginTop: hp(2),
              paddingVertical: hp(2),
            }}>
            <Text style={globalTxt.normalTxt}>
              Select a label for effective delivery
            </Text>
            <View style={{marginTop: hp(1), flexDirection: 'row'}}>
              {[
                {icon: allImage.home, txt: 'Home'},
                {icon: allImage.home, txt: 'Office'},
              ].map((item, index) => (
                <TouchableOpacity
                  onPress={() => setSelectDeliveryPlace(index)}
                  key={index}
                  style={{
                    borderColor:
                      selectDeliveryPlace === index
                        ? allColor.btnColor
                        : allColor.borderColor,
                    borderWidth: 1.4,
                    backgroundColor:
                      selectDeliveryPlace === index
                        ? 'white'
                        : allColor.inputBg,
                    borderRadius: wp(2),
                    height: hp(6),
                    ...globalStyle.spaceRowItem,
                    paddingHorizontal: wp(4),
                    marginRight: wp(4),
                  }}>
                  <Image
                    resizeMode="contain"
                    source={item.icon}
                    style={{
                      tintColor:
                        selectDeliveryPlace === index
                          ? allColor.theme
                          : allColor.primaryIcon,
                      ...globalStyle.imageSize(),
                    }}
                  />
                  <Text
                    style={{
                      ...globalTxt.regular(14),
                      marginLeft: wp(2),
                      color:
                        selectDeliveryPlace === index
                          ? allColor.theme
                          : allColor.primaryTxt,
                    }}>
                    {item.txt}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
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
      </KeyboardAwareScrollView>

      <View style={globalStyle.bottomView}>
        <CustomButton onPress={onclickSave} text="Save" />
      </View>
    </View>
  );
};

export default EditAdressInfo;

const styles = StyleSheet.create({
  toogleView: {
    backgroundColor: allColor.inputBg,
    ...globalStyle.paddingV,
    borderRadius: wp(2),
    marginTop: hp(1),
  },
  styleTxt: {
    color: allColor.primaryTxt,
    ...globalTxt.medium(18),
    marginTop: hp(2),
  },
});
