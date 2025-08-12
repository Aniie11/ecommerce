import HeaderWithColor from '@components/header/HeaderWithColor';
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
import AddCard from '@components/card/AddCard';
import AddPaymentCard from '@components/addNewCard/AddPaymentCard';
import EditPaymentInfo from '@components/addNewCard/EditPaymentInfo';

const SavedCards = ({navigation}) => {
  const [addNewCard, setAddNewCard] = useState(false);
  const [editPaymentInfo, setEditPaymentInfo] = useState(false);

  return (
    <View style={globalStyle.secondarybg}>
      <HeaderWithColor
        onpressBack={() => navigation.goBack(null)}
        showIcons={false}
        title={'Saved Cards'}
      />
      <View style={globalStyle.marginH}>
        <AddCard onPress={() => setAddNewCard(true)} />
      </View>

      <TouchableOpacity
        onPress={() => setEditPaymentInfo(true)}
        style={globalStyle.styleView}>
        <View style={globalStyle.spaceRowItem}>
          <Text style={styles.infoTxt}>Card Information</Text>

          <View style={globalStyle.itemInRow}>
            <Image
              resizeMode="contain"
              source={allImage.tick}
              style={styles.tickTxt}
            />
            <Text style={styles.defaultTxt}>Default</Text>
          </View>
        </View>

        <Text style={styles.numtxt}>Card Number</Text>

        <View style={styles.numView}>
          <Text style={styles.viewTxt}>4000 - 12XX - XXXX - 9012</Text>
        </View>

        <View style={globalStyle.spaceMarginT}>
          <View>
            <Text style={styles.styleTxt}>Card Holder</Text>

            <View style={[styles.styleView, {width: wp(30)}]}>
              <Text style={styles.viewTxt}>John Doe</Text>
            </View>
          </View>
          <View>
            <Text style={styles.styleTxt}>Expiry Date</Text>

            <View style={[styles.styleView, {width: wp(25)}]}>
              <Text style={styles.viewTxt}>01 / 30</Text>
            </View>
          </View>
          <View>
            <Text style={styles.styleTxt}>CVV</Text>

            <View style={[styles.styleView, {width: wp(20)}]}>
              <Text style={styles.viewTxt}>123</Text>
            </View>
          </View>
        </View>
      </TouchableOpacity>

      <Modal visible={addNewCard} onRequestClose={() => setAddNewCard(false)}>
        <MenuProvider>
          <AddPaymentCard onclickBack={() => setAddNewCard(false)} />
        </MenuProvider>
      </Modal>
      <Modal
        visible={editPaymentInfo}
        onRequestClose={() => setEditPaymentInfo(false)}>
        <MenuProvider>
          <EditPaymentInfo onclickBack={() => setEditPaymentInfo(false)} />
        </MenuProvider>
      </Modal>
    </View>
  );
};

export default SavedCards;

const styles = StyleSheet.create({
  styleTxt: {
    color: allColor.primaryTxt,
    ...globalTxt.regular(12),
  },
  styleView: {
    ...globalStyle.styleBorder,
    marginTop: hp(1),
    height: hp(6.5),
    borderRadius: wp(2),
    ...globalStyle.itemInCenter,
  },
  viewTxt: {
    color: allColor.neutralTxt,
    ...globalTxt.medium(16),
  },
  toogleView: {
    backgroundColor: allColor.inputBg,
    ...globalStyle.paddingV,
    borderRadius: wp(2),
    marginTop: hp(1),
  },
  infoTxt: {color: allColor.primaryTxt, ...globalTxt.medium(18)},
  tickTxt: {
    tintColor: allColor.theme,
    ...globalStyle.imageSize(wp(4)),
    marginRight: wp(2),
  },
  defaultTxt: {color: allColor.theme, ...globalTxt.medium(16)},
  numtxt: {
    color: allColor.primaryTxt,
    ...globalTxt.regular(12),
    marginTop: hp(2),
  },
  numView: {
    ...globalStyle.styleBorder,
    marginTop: hp(1.5),
    width: wp(92),
    height: hp(6.5),
    borderRadius: wp(2),
    ...globalStyle.itemInCenter,
  },
});
