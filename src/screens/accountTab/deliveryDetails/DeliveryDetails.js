import {
  StyleSheet,
  Text,
  View,
  Image,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import React from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {globalStyle, allImage, globalTxt, allColor, allFont} from '@constants';
import HeaderWithColor from '@components/header/HeaderWithColor';
import SquareIcon from '@components/viewStyle/SquareIcon';
import MyOrderCard from '@components/card/MyOrderCard';

const DeliveryDetails = ({navigation}) => {
  const trackingProcess = [
    {
      status: 'Shipped',
      time: '09-05 15:40',
      details:
        'Your package has been shipped by NP-DEX with tracking DEXNP20568946131',
    },
    {
      status: 'Arrived at our warehouse',
      time: '09-05 15:40',
      details: 'Your package has arrived at our warehouse',
    },
    {
      status: 'Pickup in Process',
      time: '09-05 15:40',
      details:
        'The logistics company has picked up your package from the seller',
    },
    {
      status: 'Package being Prepared',
      time: '09-05 15:40',
      details: 'Your package is being prepared by the seller',
    },
    {
      status: 'Package processing started',
      time: '09-05 15:40',
      details: 'Your package is being prepared by the seller',
    },
  ];
  return (
    <View style={globalStyle.secondarybg}>
      <HeaderWithColor
        onpressBack={() => navigation.goBack(null)}
        showIcons={false}
        title={'Delivery Details'}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{paddingBottom: hp(3)}}>
        <View style={styles.container}>
          <View style={styles.box}>
            <Text style={styles.boxTxt}>Shipping</Text>
            <Text style={styles.boxTxt1}>Get by Sat 12 Sept - 15 Sept</Text>
          </View>

          <View style={styles.container1}>
            <View style={globalStyle.spaceRowItem}>
              <Image
                resizeMode="contain"
                source={allImage.img}
                style={globalStyle.square(wp(12), wp(1))}
              />
              <View style={styles.flex}>
                <Text style={globalTxt.medium()}>Courier BKP-John Mcklen</Text>
                <Text style={globalTxt.regular(13)}>
                  Delivery Partner: NP-DEX
                </Text>
              </View>
            </View>
          </View>
          <View style={styles.container1}>
            <View style={globalStyle.spaceRowItem}>
              <View style={styles.flex1}>
                <Text style={globalTxt.regular(14)}>
                  Tracking Number:
                  <Text style={{color: allColor.themeTxt}}>
                    {''} DEXNP2056894
                  </Text>
                </Text>
              </View>
              <SquareIcon
                styleView={styles.square}
                icon={allImage.copy}
                styleIcon={globalStyle.imageSize(wp(4))}
              />
            </View>
          </View>
          <View style={styles.container1}>
            <View style={styles.row}>
              <Image
                resizeMode="contain"
                source={allImage.userReceive}
                style={globalStyle.imageSize()}
              />

              <View style={styles.flex}>
                <Text style={globalTxt.regular()}>Receiver: John Doe</Text>
                <Text style={globalTxt.regular(13)}>9805689756</Text>
                <Text style={globalTxt.dateTxt}>
                  Bagmati, Bhaktapur, Lokanthali
                </Text>
              </View>
            </View>
          </View>
          <View style={styles.container1}>
            <Text style={globalTxt.medium()}>Tracking Process</Text>

            <View>
              <View style={styles.flex}>
                {trackingProcess.map((item, index) => (
                  <View key={index} style={{marginTop: hp(2)}}>
                    <Text style={{...globalTxt.medium()}}>{item.status}</Text>
                    <Text style={globalTxt.dateTxt}>{item.time}</Text>
                    <Text style={globalTxt.regular(13)}>{item.details}</Text>
                  </View>
                ))}
              </View>
            </View>

            <View style={globalStyle.makeLine} />
            <Text style={{...globalTxt.regular(), textAlign: 'center'}}>
              View Less
            </Text>
          </View>

          <MyOrderCard showStatus={false} />
        </View>
      </ScrollView>
    </View>
  );
};

export default DeliveryDetails;

const styles = StyleSheet.create({
  container: {marginTop: hp(2), marginHorizontal: wp(4)},
  box: {
    width: wp(92),
    paddingVertical: hp(3),
    backgroundColor: allColor.theme,
    borderRadius: wp(2),
    paddingHorizontal: wp(5),
    marginBottom: hp(1),
  },
  boxTxt: {color: 'white', ...globalTxt.semiBold(18)},
  boxTxt1: {
    color: 'white',
    ...globalTxt.regular(14),
    marginTop: hp(1),
  },
  container1: {
    ...globalStyle.styleView,
    borderRadius: wp(2),
  },
  flex: {flex: 1, marginLeft: wp(4)},
  square: {
    ...globalStyle.squareView(wp(8), wp(2)),
    backgroundColor: allColor.theme,
  },
  flex1: {flex: 0.9},
  row: {flexDirection: 'row'},
});
