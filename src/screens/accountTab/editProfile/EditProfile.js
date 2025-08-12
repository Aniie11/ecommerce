import {
  StyleSheet,
  Text,
  View,
  Image,
  ScrollView,
  TouchableOpacity,
  FlatList,
  Keyboard,
} from 'react-native';
import React, {useState, useEffect} from 'react';
import HeaderWithColor from '@components/header/HeaderWithColor';
import {globalStyle, allColor, allFont, allImage, globalTxt} from '@constants';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import ProfileInput from '@components/profile/ProfileInput';
import MenuPopup from '@components/menuPopup/MenuPopup';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import CustomButton from '@components/button/CustomButton';
import ProfilePopup from '@components/profile/ProfilePopup';
import ViewWithIcon from '@components/viewStyle/ViewWithIcon';
import ProfileViewWithIcon from '@components/profile/ProfileViewWithIcon';

const EditProfile = ({navigation}) => {
  const [selectLocation, setSelectLocation] = useState('Katmandu');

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
        showIcons={false}
        title={'Edit Profile'}
        onpressBack={() => navigation.goBack(null)}
      />

      <KeyboardAwareScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{paddingBottom: hp(3)}}>
        <View style={styles.container}>
          <Image
            source={allImage.personImg}
            style={globalStyle.circlePanelAtWidth(wp(35))}
          />
          <TouchableOpacity style={styles.imgView1}>
            <Image
              resizeMode="contain"
              source={allImage.camera}
              style={globalStyle.imageSize()}
            />
          </TouchableOpacity>
        </View>

        <View style={globalStyle.marginH}>
          <ProfileInput
            title={'Email'}
            icon={allImage.mail}
            placeholder="Gustavoo123@gmail.com"
          />
          <ProfileInput
            title={'Mobile'}
            icon={allImage.call}
            placeholder="985689783"
          />
          <ProfilePopup
            title="Location"
            data={['abc', 'xyz', 'mno']}
            onSelect={item => setSelectLocation(item)}
            selectedValue={selectLocation}
            icon={allImage.pin}
          />
          <ProfileViewWithIcon
            icon={allImage.calendar}
            title={'Date of Birth'}
            txt="11 / 08 / 1993"
            styleView={{borderBottomWidth: 1}}
          />

          <ProfileInput
            title={'Gender'}
            icon={allImage.gender}
            placeholder="Male"
          />
        </View>
      </KeyboardAwareScrollView>
      {btnVisible && (
        <View style={globalStyle.bottomView}>
          <CustomButton onPress={() => navigation.goBack(null)} text="Save" />
        </View>
      )}
    </View>
  );
};

export default EditProfile;

const styles = StyleSheet.create({
  imgView1: {
    ...globalStyle.circlePanelAtWidth(wp(9)),
    alignSelf: 'center',
    ...globalStyle.itemInCenter,
    marginLeft: wp(22),
    marginTop: hp(-4),
    backgroundColor: allColor.theme,
  },
  container: {
    ...globalStyle.itemInCenter,
    ...globalStyle.margin,
    marginBottom: hp(1),
  },
});
