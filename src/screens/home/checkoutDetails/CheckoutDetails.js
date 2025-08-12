import CustomButton from '@components/button/CustomButton';
import MyCartCard from '@components/card/MyCartCard';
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
  Modal,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import CustomTxtInput from '@components/input/CustomTxtInput';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import AddressCard from '@components/card/AddressCard';
import PayMethodCard from '@components/card/PayMethodCard';
import AddCard from '@components/card/AddCard';
import CircleWithIcon from '@components/viewStyle/CircleWithIcon';
import {MenuProvider} from 'react-native-popup-menu';
import AddAdressInfo from '@components/addNewCard/AddAdressInfo';
import EditAdressInfo from '@components/addNewCard/EditAddressInfo';

const Checkout = ({navigation}) => {
  const [selectTabs, setSelectTabs] = useState('Address');
  const [chooseDeliveryOption, setChooseDeliveryOption] = useState(false);
  const [addNewCard, setAddNewCard] = useState(false);
  const [editCard, setEditCard] = useState(false);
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
        title={'Checkout'}
        showIcons={false}
      />

      <View style={styles.tabView}>
        {['Address', 'Shipping', 'Payment'].map((item, index) => (
          <TouchableOpacity
            onPress={() => setSelectTabs(item)}
            key={index}
            style={[
              styles.tabView1,
              {
                borderColor:
                  selectTabs === item ? allColor.theme : allColor.borderColor,
              },
            ]}>
            <Text
              style={{
                fontFamily:
                  selectTabs === item ? allFont.medium : allFont.regular,
                fontSize: selectTabs === item ? 18 : 16,
                color:
                  selectTabs === item ? allColor.themeTxt : allColor.primaryTxt,
              }}>
              {item}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={globalStyle.flex1}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{paddingBottom: hp(20)}}>
          {selectTabs === 'Address' && (
            <View>
              <View style={globalStyle.marginH}>
                <AddressCard
                  onpressEdit={() => setEditCard(true)}
                  stylesmain={styles.row}
                />

                <AddCard
                  txt="Add New Address"
                  onPress={() => setAddNewCard(true)}
                />

                <View>
                  <CustomTxtInput
                    title={'Your comment'}
                    placeholder="Second Floor"
                    styleInput={styles.input}
                  />
                </View>
              </View>

              <Modal
                visible={addNewCard}
                onRequestClose={() => setAddNewCard(false)}>
                <MenuProvider>
                  <AddAdressInfo
                    onclickCancel={() => setAddNewCard(false)}
                    onclickSave={() => setAddNewCard(false)}
                  />
                </MenuProvider>
              </Modal>
              <Modal
                visible={editCard}
                onRequestClose={() => setEditCard(false)}>
                <MenuProvider>
                  <EditAdressInfo
                    onclickCancel={() => setEditCard(false)}
                    onclickSave={() => setEditCard(false)}
                  />
                </MenuProvider>
              </Modal>
            </View>
          )}

          {selectTabs === 'Shipping' && (
            <View>
              <View style={styles.viewS}>
                <Text style={globalTxt.regular()}>Package 2 of 2</Text>
                <Text style={globalTxt.dateTxt}>Shipped by Phillip Levin</Text>
              </View>

              <View style={globalStyle.marginH}>
                <Text style={styles.styleTxt}>Choose your delivery option</Text>
                <TouchableOpacity
                  onPress={() => setChooseDeliveryOption(true)}
                  style={{
                    marginTop: hp(2),
                    borderWidth: 1,
                    borderRadius: wp(2),
                    ...globalStyle.paddingV,
                    borderColor: chooseDeliveryOption
                      ? allColor.theme
                      : allColor.borderColor,
                  }}>
                  <View style={globalStyle.spaceRowItem}>
                    <Text style={globalTxt.regular(18)}>$5.00</Text>
                    <CircleWithIcon
                      styleView={{
                        ...globalStyle.circlePanelAtWidth(wp(6)),

                        backgroundColor: chooseDeliveryOption
                          ? allColor.theme
                          : allColor.bg,
                      }}
                      icon={allImage.tick}
                      styleIcon={styles.tickIcon}
                    />
                  </View>
                  <Text style={styles.styleTxt1}>Home Delivery</Text>
                  <Text style={globalTxt.dateTxt}>Est. Arrival 05-08 Apr</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() => setChooseDeliveryOption(false)}
                  style={{
                    marginTop: hp(2),
                    borderWidth: 1,
                    borderRadius: wp(2),
                    ...globalStyle.paddingV,
                    borderColor: chooseDeliveryOption
                      ? allColor.borderColor
                      : allColor.theme,
                  }}>
                  <View style={globalStyle.spaceRowItem}>
                    <Text style={globalTxt.regular(18)}>Feature two</Text>
                    <CircleWithIcon
                      styleView={{
                        ...globalStyle.circlePanelAtWidth(wp(6)),
                        backgroundColor: chooseDeliveryOption
                          ? allColor.primaryBg
                          : allColor.theme,
                      }}
                      icon={allImage.tick}
                      styleIcon={styles.tickIcon}
                    />
                  </View>
                  <Text style={globalTxt.desTxt1}>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                    Augue ornare amet quis pretium commodo id eleifend. A lorem
                    hac urna sagittis bibendum sed aliquet faucibus.{' '}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          )}

          {selectTabs === 'Payment' && (
            <View>
              <Text style={styles.styleTxt2}>Recommended method(s)</Text>
              <PayMethodCard
                showSubTxt={true}
                icon={allImage.esewa}
                title="eSewa Mobile Wallet"
                subTxt="eSewa Mobile Wallet"
                onPress={() => navigation.navigate('PaymentDetails')}
              />
              <PayMethodCard
                showSubTxt={true}
                icon={allImage.applepay}
                stylePayIcon={globalStyle.imageSize(wp(12))}
                title="Apple Pay"
                subTxt="Apple Payment"
                onPress={() => navigation.navigate('PaymentDetails')}
              />

              <Text style={styles.styleTxt2}>Payment method(s)</Text>
              <PayMethodCard
                icon={allImage.credit}
                title="Credit/Debit Card"
                onPress={() => navigation.navigate('PaymentDetails')}
              />
              <PayMethodCard
                icon={allImage.cash}
                title="Cash on Delivery"
                onPress={() => navigation.navigate('PaymentDetails')}
              />
            </View>
          )}
        </ScrollView>
      </View>

      {btnVisible && (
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
              onPress={() => navigation.navigate('PaymentDetails')}
              styleBtn={{marginTop: hp(3)}}
              text="Checkout"
            />
          </View>
        </View>
      )}
    </View>
  );
};

export default Checkout;

const styles = StyleSheet.create({
  tabView: {
    height: hp(7),
    borderBottomWidth: 2,
    ...globalStyle.spaceRowItem,
    borderColor: allColor.borderColor,
  },
  tabView1: {
    height: hp(7),
    ...globalStyle.itemInCenter,
    marginTop: hp(0.2),
    width: wp(33.3),
    borderBottomWidth: 3,
  },
  row: {...globalStyle.styleBorder, marginTop: hp(2)},
  input: {
    height: hp(15),
    textAlignVertical: 'top',
    paddingVertical: hp(2),
  },
  viewS: {
    ...globalStyle.spaceRowItem,
    paddingHorizontal: wp(4),
    paddingVertical: hp(2),
    ...globalStyle.bottomBorder,
  },
  styleTxt: {...globalTxt.regular(), marginTop: hp(1.5)},
  tickIcon: {
    ...globalStyle.imageSize(wp(3)),
    tintColor: 'white',
  },
  styleTxt1: {marginTop: hp(1), ...globalTxt.regular(14)},
  styleTxt2: {
    marginTop: hp(2),
    marginLeft: wp(4),
    ...globalTxt.regular(),
  },

  bottom: {justifyContent: 'flex-end'},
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
});
