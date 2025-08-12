import InboxCard from '@components/card/InboxCard';
import TabHeader from '@components/header/TabHeader';
import {globalStyle, allColor, allFont, allImage, globalTxt} from '@constants';
import React, {useState, useRef} from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

const MyAccount = ({navigation}) => {
  const screens = ({icon, title, onPress, isBorder = true}) => {
    return (
      <TouchableOpacity
        onPress={() => navigation.navigate(onPress)}
        style={[
          styles.styleT,
          {
            borderBottomWidth: isBorder ? 0.8 : 0,
            paddingBottom: isBorder ? hp(2) : 0,
          },
        ]}>
        <Image resizeMode="contain" source={icon} style={styles.iconT} />
        <Text style={globalTxt.regular()}>{title}</Text>
      </TouchableOpacity>
    );
  };
  return (
    <View style={globalStyle.secondarybg}>
      <TabHeader
        title={'My Account'}
        onpressRightImg={() => navigation.navigate('Notification')}
        onpressSideImg={() => navigation.navigate('MyCart')}
      />
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={globalStyle.styleView}>
          <View style={globalStyle.itemInRow}>
            <Image
              resizeMode="contain"
              source={allImage.personImg}
              style={globalStyle.circlePanelAtWidth(wp(20))}
            />
            <View style={styles.flex}>
              <Text style={styles.nameTxt}>Gustavo Calzoni</Text>
              <Text style={styles.numTxt}>9805689756</Text>
            </View>
          </View>
        </View>
        <View style={globalStyle.styleView}>
          <Text style={styles.styleTxt}>Account</Text>
          {screens({
            icon: allImage.userC,
            title: 'My Profile',
            onPress: 'MyProfile',
          })}
          {screens({
            icon: allImage.parcel,
            title: 'My Order',
            onPress: 'MyOrder',
          })}
          {screens({
            icon: allImage.starReview,
            title: 'My Reviews',
            onPress: 'MyReviews',
            isBorder: false,
          })}
        </View>
        <View style={globalStyle.styleView}>
          <Text style={styles.styleTxt}>Security</Text>
          {screens({
            icon: allImage.card,
            title: 'Saved Cards',
            onPress: 'SavedCards',
          })}
          {screens({
            icon: allImage.key,
            title: 'Change Password',
            onPress: 'ChangePassword',
            isBorder: false,
          })}
        </View>

        <View style={globalStyle.styleView}>
          <Text style={styles.styleTxt}>General</Text>
          {screens({
            icon: allImage.location,
            title: 'Address',
            onPress: 'Address',
          })}
          {screens({
            icon: allImage.msg,
            title: 'Message Settings',
            onPress: 'MessageSettings',
            isBorder: false,
          })}
        </View>
        <View style={globalStyle.styleView}>
          <Text style={styles.styleTxt}>Help & Legal</Text>
          {screens({
            icon: allImage.quemark,
            title: 'Help',
            onPress: 'Help',
          })}
          {screens({
            icon: allImage.shield,
            title: 'Policies',
            onPress: 'Policies',
            isBorder: false,
          })}
        </View>
        <View style={[globalStyle.styleView, {marginBottom: 0}]}>
          <Text style={styles.styleTxt}>Logout</Text>
          {screens({
            icon: allImage.logout,
            title: 'Logout',
            onPress: 'Profile',
          })}
        </View>
      </ScrollView>
    </View>
  );
};

export default MyAccount;

const styles = StyleSheet.create({
  styleTxt: {
    ...globalTxt.regular(16),
    color: allColor.primaryTxt,
  },
  styleT: {
    paddingTop: hp(2),
    ...globalStyle.itemInRow,
    borderColor: allColor.borderColor,
  },
  iconT: {
    ...globalStyle.imageSize(wp(5)),
    tintColor: allColor.secondaryIcon,
    marginRight: wp(4),
  },
  flex: {marginLeft: wp(4), flex: 1},
  nameTxt: {
    color: allColor.neutralDarkTxt,
    ...globalTxt.semiBold(18),
  },
  numTxt: {
    color: allColor.primaryTxt,
    ...globalTxt.regular(16),
  },
});
