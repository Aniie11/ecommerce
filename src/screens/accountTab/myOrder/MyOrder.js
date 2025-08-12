import MyOrderCard from '@components/card/MyOrderCard';
import TrackPackageCard from '@components/card/TrackPackageCard';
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
  FlatList,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

const MyOrder = ({navigation}) => {
  const [selectProcess, setSelectProcess] = useState(0);

  const orderProcess = [
    {
      icon: allImage.card1,
      txt: 'To Pay',
    },
    {
      icon: allImage.truck,
      txt: 'To Ship',
    },
    {
      icon: allImage.box,
      txt: 'To Receive',
    },
    {
      icon: allImage.returnIcon,
      txt: 'My Returns',
    },
    {
      icon: allImage.cancelBox,
      txt: 'My Cancellations',
    },
  ];
  return (
    <View style={globalStyle.secondarybg}>
      <HeaderWithColor
        onpressBack={() => navigation.goBack(null)}
        showIcons={false}
        title={'My Order'}
      />

      <View
        style={{
          marginVertical: hp(2),
          ...globalStyle.spaceRowItem,
          paddingHorizontal: wp(4),
        }}>
        <Text style={globalTxt.regular(14)}>Track Package</Text>
        <Text style={{...globalTxt.medium(14), color: allColor.theme}}>
          In Process
        </Text>
      </View>

      <View style={[globalStyle.styleView, {paddingHorizontal: 0}]}>
        <TrackPackageCard
          styleMain={{marginTop: 0}}
          onPress={() => navigation.navigate('TrackPackage')}
        />
      </View>
      <View style={{backgroundColor: 'white', paddingVertical: hp(2.5)}}>
        <View style={{flexDirection: 'row'}}>
          <ScrollView
            horizontal={true}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{paddingRight: wp(4)}}>
            {orderProcess.map((item, index) => (
              <TouchableOpacity
                onPress={() => setSelectProcess(index)}
                key={index}
                style={{
                  backgroundColor:
                    selectProcess === index ? allColor.theme : allColor.inputBg,
                  borderRadius: wp(4),
                  paddingTop: hp(3),
                  ...globalStyle.itemInCenter,
                  marginLeft: wp(4),
                  paddingHorizontal: wp(5),
                  paddingBottom: hp(2),
                }}>
                <View>
                  <Image
                    style={[
                      globalStyle.imageSize(wp(6)),
                      {
                        tintColor:
                          selectProcess === index ? 'white' : allColor.theme,
                      },
                    ]}
                    source={item.icon}
                  />

                  <View
                    style={[
                      styles.styleBell1,
                      {
                        backgroundColor:
                          selectProcess === index ? 'white' : allColor.theme,
                      },
                    ]}>
                    <Text
                      style={[
                        styles.bellTxt,
                        {
                          color:
                            selectProcess === index
                              ? allColor.themeTxt
                              : 'white',
                        },
                      ]}>
                      2
                    </Text>
                  </View>
                </View>
                <Text
                  style={{
                    marginTop: hp(1),
                    color:
                      selectProcess === index ? 'white' : allColor.themeTxt,
                    ...globalTxt.regular(12),
                  }}>
                  {item.txt}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      </View>
      <View>
        <FlatList
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{paddingBottom: hp(2)}}
          data={[0, 1, 2, 3, 4]}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({item, index}) => (
            <MyOrderCard
              onPress={() => navigation.navigate('ShipOrderDetails')}
              orderStatus={
                selectProcess === 0
                  ? 'To Pay'
                  : selectProcess === 1
                  ? 'Shipped'
                  : selectProcess === 2
                  ? 'Out for Delivery'
                  : selectProcess === 4
                  ? 'Cancelled'
                  : 'Returned'
              }
              isStatus={
                selectProcess === 4 ? false : selectProcess === 3 ? false : true
              }
            />
          )}
        />
      </View>
    </View>
  );
};

export default MyOrder;

const styles = StyleSheet.create({
  styleBell1: {
    position: 'absolute',
    backgroundColor: 'white',
    ...globalStyle.itemInCenter,
    ...globalStyle.circlePanelAtWidth(wp(4)),
    left: wp(3),
    top: hp(-0.8),
  },
  bellTxt: {
    ...globalTxt.semiBold(10),
    color: allColor.themeTxt,
  },
});
