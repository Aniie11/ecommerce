import {
  StyleSheet,
  Text,
  View,
  Image,
  ScrollView,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import React from 'react';
import HeaderWithColor from '@components/header/HeaderWithColor';
import {globalStyle, allColor, allFont, allImage, globalTxt} from '@constants';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import ProfileInput from '@components/profile/ProfileInput';

const MyProfile = ({navigation}) => {
  return (
    <View style={globalStyle.globalBg}>
      <HeaderWithColor
        showBellFlag={false}
        showSideImg={false}
        rightImg={allImage.edit}
        title={'My Profile'}
        onpressBack={() => navigation.goBack(null)}
        onclickRightImg={() => navigation.navigate('EditProfile')}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{paddingBottom: hp(3)}}>
        <View style={styles.container}>
          <View style={styles.container1}>
            <Text style={styles.nameTxt}>Gustavo Calzoni</Text>
            <Text style={styles.numTxt}>9805689756</Text>
          </View>
          <View style={styles.imgView}>
            <Image
              source={allImage.personImg}
              style={globalStyle.circlePanelAtWidth(wp(35))}
            />
          </View>
        </View>

        <View style={globalStyle.marginH}>
          <ProfileInput
            isEditable={false}
            title={'Email'}
            icon={allImage.mail}
            placeholder="Gustavoo123@gmail.com"
          />
          <ProfileInput
            isEditable={false}
            title={'Mobile'}
            icon={allImage.call}
            placeholder="985689783"
          />
          <ProfileInput
            isEditable={false}
            title={'Location'}
            icon={allImage.pin}
            placeholder="Kathmandu, Nepal"
          />
          <ProfileInput
            isEditable={false}
            title={'Date of Birth'}
            icon={allImage.calendar}
            placeholder="11 / 08 / 1993"
          />

          <ProfileInput
            isEditable={false}
            title={'Gender'}
            icon={allImage.gender}
            placeholder="Male"
          />
        </View>
      </ScrollView>
    </View>
  );
};

export default MyProfile;

const styles = StyleSheet.create({
  container: {
    ...globalStyle.itemInCenter,
    ...globalStyle.margin,
    marginBottom: hp(1),
  },
  container1: {
    backgroundColor: allColor.theme,
    alignItems: 'center',
    width: wp(92),
    paddingBottom: hp(2),
    borderRadius: wp(4),
    justifyContent: 'flex-end',
    height: hp(23),
    marginTop: hp(5),
  },
  nameTxt: {color: 'white', ...globalTxt.semiBold(24)},
  numTxt: {color: 'white', ...globalTxt.regular(18)},
  imgView: {position: 'absolute', top: hp(-1)},
});
