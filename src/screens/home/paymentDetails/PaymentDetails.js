import CustomButton from '@components/button/CustomButton';
import AddCard from '@components/card/AddCard';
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
import AddPaymentCard from '@components/addNewCard/AddPaymentCard';
import EditPaymentInfo from '@components/addNewCard/EditPaymentInfo';

const PaymentDetails = ({navigation}) => {
  const [addNewCard, setAddNewCard] = useState(false);
  const [editPaymentInfo, setEditPaymentInfo] = useState(false);

  return (
    <View style={globalStyle.globalBg}>
      <HeaderWithColor
        onpressBack={() => navigation.goBack(null)}
        showIcons={false}
        title={'Credit/Debit Card'}
      />
      <View style={styles.disView}>
        <Image
          resizeMode="contain"
          source={allImage.offer}
          style={globalStyle.imageSize()}
        />
        <Text style={styles.disTxt}>Get partner discount upto 20%</Text>
      </View>

      <View style={globalStyle.marginH}>
        <AddCard onPress={() => setAddNewCard(true)} />

        <View style={globalStyle.spaceMarginT}>
          <Text style={styles.infoTxt}>Card Information</Text>
          <TouchableOpacity onPress={() => setEditPaymentInfo(true)}>
            <Text style={styles.defaultTxt}>Edit</Text>
          </TouchableOpacity>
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
      </View>
      <View style={styles.bottom}>
        <View style={styles.viewBottom}>
          <View style={styles.priceView}>
            <View style={styles.priceView1}>
              <Text style={globalTxt.normalMediumTxt}>Shipping Fee</Text>
            </View>
            <View>
              <Text style={globalTxt.PriceTxt}>$5.0</Text>
            </View>
          </View>

          <View style={styles.priceView}>
            <View style={styles.priceView1}>
              <Text style={globalTxt.normalMediumTxt}>Coupon Code</Text>
            </View>
            <View>
              <Text style={globalTxt.PriceTxt}>-10%</Text>
            </View>
          </View>

          <View style={styles.priceView}>
            <View style={styles.priceView1}>
              <Text style={globalTxt.normalMediumTxt}>Total</Text>
            </View>
            <View>
              <Text style={globalTxt.PriceTxt}>$577.0</Text>
            </View>
          </View>
          <CustomButton
            onPress={() => navigation.navigate('OrderDetails')}
            styleBtn={{marginTop: hp(3)}}
            text="Place Order"
          />
        </View>
      </View>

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

export default PaymentDetails;

const styles = StyleSheet.create({
  infoTxt: {color: allColor.primaryTxt, ...globalTxt.medium(18)},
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
  bottom: {flex: 1, justifyContent: 'flex-end'},
  viewBottom: {
    backgroundColor: 'white',
    borderTopLeftRadius: wp(6),
    borderTopRightRadius: wp(6),
    paddingHorizontal: wp(4),
    paddingBottom: hp(3),
    ...globalStyle.shadow,
    paddingTop: hp(1),
  },
  priceView: {...globalStyle.spaceRowItem, marginTop: hp(1.5)},
  priceView1: {flex: 0.7},
  disView: {
    paddingHorizontal: wp(4),
    paddingVertical: hp(1.5),
    ...globalStyle.itemInRow,
    backgroundColor: allColor.fadedRed,
  },
  disTxt: {
    color: allColor.redishColor,
    ...globalTxt.regular(14),
    marginLeft: wp(3),
  },
});
