import React from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {StyleSheet, Text, View, Image, TouchableOpacity} from 'react-native';
import {globalStyle, allColor, allFont, allImage, globalTxt} from '@constants';

const AddressCard = ({
  name = 'John Doe',
  onpressEdit,
  phoneNumber = '9804586789',
  location = 'Lokanthali',
  address = ' Bagmati, Bhaktapur, Lokanthali Area',
  place = 'home',
  onPress,
  showDefault = false,
  stylesmain,
}) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[
        styles.container,
        {
          ...stylesmain,
        },
      ]}>
      <View style={globalStyle.spaceRowItem}>
        <Text style={globalTxt.normalTxt}>{name}</Text>

        {showDefault ? (
          <View style={globalStyle.itemInRow}>
            <Image
              resizeMode="contain"
              source={allImage.tick}
              style={styles.tickIcon}
            />
            <Text style={styles.styleTxt}>Default</Text>
          </View>
        ) : (
          <TouchableOpacity onPress={onpressEdit}>
            <Text style={styles.styleTxt}>Edit</Text>
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.homeView}>
        <Text style={styles.homeTxt}>{place}</Text>
      </View>
      <Text style={styles.numTxt}>{phoneNumber}</Text>
      <Text style={styles.locTxt}>{location}</Text>
      <Text style={styles.locTxt}>{address}</Text>
    </TouchableOpacity>
  );
};

export default AddressCard;

const styles = StyleSheet.create({
  container: {...globalStyle.styleView, borderRadius: wp(2)},
  styleTxt: {color: allColor.theme, ...globalTxt.medium(16)},
  tickIcon: {
    tintColor: allColor.theme,
    ...globalStyle.imageSize(wp(4)),
    marginRight: wp(2),
  },
  homeView: {
    ...globalStyle.itemInCenter,
    borderRadius: wp(6),
    height: hp(4),
    paddingHorizontal: wp(4),
    width: wp(20),
    backgroundColor: allColor.theme,
    marginTop: hp(2),
  },
  homeTxt: {color: 'white', ...globalTxt.regular(14)},
  numTxt: {
    color: allColor.neutralTxt,
    ...globalTxt.medium(14),
    marginTop: hp(2),
  },
  locTxt: {
    color: allColor.primaryTxt,
    ...globalTxt.regular(14),
  },
});
