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

const TrackPackage = ({navigation}) => {
  const [selectTabs, setSelectTabs] = useState(0);

  return (
    <View style={globalStyle.globalBg}>
      <HeaderWithColor
        onpressBack={() => navigation.goBack(null)}
        showIcons={false}
        title={'Track Package'}
      />

      <View style={styles.styleTab}>
        {['Ongoing', 'Delivered'].map((item, index) => (
          <TouchableOpacity
            key={index}
            onPress={() => setSelectTabs(index)}
            style={{
              borderBottomWidth: selectTabs === index ? 2 : 0,
              ...styles.styleTabView,
            }}>
            <Text
              style={{
                fontFamily:
                  selectTabs === index ? allFont.medium : allFont.regular,
                color:
                  selectTabs === index ? allColor.theme : allColor.primaryTxt,
                fontSize: 14,
              }}>
              {item}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {selectTabs === 0 && (
        <View style={globalStyle.flex1}>
          <FlatList
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{paddingBottom: hp(2)}}
            data={[0, 1, 2, 3, 4]}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({item, index}) => (
              <TrackPackageCard
                onPress={() => navigation.navigate('DeliveryDetails')}
              />
            )}
          />
        </View>
      )}
      {selectTabs === 1 && (
        <View style={globalStyle.flex1}>
          <FlatList
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{paddingBottom: hp(2)}}
            data={[0]}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({item, index}) => (
              <TrackPackageCard
                onPress={() => navigation.navigate('DeliveryDetails')}
                packageStatus="Delivered"
                info="Your package has been delivered"
              />
            )}
          />
        </View>
      )}
    </View>
  );
};

export default TrackPackage;

const styles = StyleSheet.create({
  styleTab: {
    backgroundColor: 'white',
    height: hp(7),
    width: wp(100),
    ...globalStyle.spaceRowItem,
    paddingHorizontal: wp(8),
  },
  styleTabView: {
    height: hp(7),
    width: wp(43),
    ...globalStyle.itemInCenter,
    borderColor: allColor.theme,
  },
});
