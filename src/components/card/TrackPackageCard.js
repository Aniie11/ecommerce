import {StyleSheet, Text, View, Image, TouchableOpacity} from 'react-native';
import React from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {globalStyle, allColor, allFont, allImage, globalTxt} from '@constants';

const TrackPackageCard = ({
  productIcon = allImage.img,
  packageStatus = 'Shipped',
  time = '17:25 ',
  date = 'Sept 09',
  info = 'Your package has been shipped by abc with tracking numberPK-2535645365226522',
  onPress,
  styleMain,
}) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={{
        backgroundColor: 'white',
        marginTop: hp(2.5),
        paddingHorizontal: wp(4),
        ...styleMain,
      }}>
      <View style={globalStyle.itemInRow}>
        <Image
          resizeMode="contain"
          source={productIcon}
          style={{height: hp(10), width: wp(25), borderRadius: wp(2)}}
        />
        <View
          style={{
            marginLeft: wp(4),
            flex: 1,
          }}>
          <View style={globalStyle.spaceRowItem}>
            <View style={globalStyle.itemInRow}>
              <Text style={{color: allColor.theme, ...globalTxt.medium(14)}}>
                {packageStatus}
              </Text>
              <Image
                resizeMode="contain"
                source={allImage.next}
                style={{
                  tintColor: allColor.theme,
                  ...globalStyle.imageSize(wp(4)),
                }}
              />
            </View>
            <Text style={{color: allColor.dateColor, ...globalTxt.regular(12)}}>
              {time} {date}
            </Text>
          </View>
          <Text style={[globalTxt.regular(12), {marginTop: hp(1)}]}>
            {info}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default TrackPackageCard;

const styles = StyleSheet.create({});
