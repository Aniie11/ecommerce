import CustomButton from '@components/button/CustomButton';
import HeaderWithColor from '@components/header/HeaderWithColor';
import InputComponent from '@components/input/InputComponent';
import MenuPopup from '@components/menuPopup/MenuPopup';
import ToogleSwitch from '@components/toogleComponent/ToogleSwitch';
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
import {MenuProvider} from 'react-native-popup-menu';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import AddressCard from '@components/card/AddressCard';
import AddCard from '@components/card/AddCard';
import AddAdressInfo from '@components/addNewCard/AddAdressInfo';
import EditAdressInfo from '@components/addNewCard/EditAddressInfo';

const Address = ({navigation}) => {
  const [addNewCard, setAddNewCard] = useState(false);
  const [editCard, setEditCard] = useState(false);

  return (
    <View style={globalStyle.secondarybg}>
      <HeaderWithColor
        onpressBack={() => navigation.goBack(null)}
        showIcons={false}
        title={'Address'}
      />

      <View style={globalStyle.marginH}>
        <AddCard txt="Add New Address" onPress={() => setAddNewCard(true)} />

        <AddressCard onPress={() => setEditCard(true)} showDefault={true} />
      </View>

      <Modal visible={addNewCard} onRequestClose={() => setAddNewCard(false)}>
        <MenuProvider>
          <AddAdressInfo
            onclickCancel={() => setAddNewCard(false)}
            onclickSave={() => setAddNewCard(false)}
          />
        </MenuProvider>
      </Modal>
      <Modal visible={editCard} onRequestClose={() => setEditCard(false)}>
        <MenuProvider>
          <EditAdressInfo
            onclickCancel={() => setEditCard(false)}
            onclickSave={() => setEditCard(false)}
          />
        </MenuProvider>
      </Modal>
    </View>
  );
};

export default Address;

const styles = StyleSheet.create({
  toogleView: {
    backgroundColor: allColor.inputBg,
    ...globalStyle.paddingV,
    borderRadius: wp(2),
    marginTop: hp(1),
  },
});
