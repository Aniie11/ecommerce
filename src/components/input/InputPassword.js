import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Image,
} from 'react-native';
import React, {useState} from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {allColor, allFont, globalStyle, allImage} from '@constants';

const InputPassword = ({
  title,
  icon = allImage.lock,
  showTitle = true,
  isRequired = false,
  txtStyle,
  styleView,
  styleInput,
  styleIcon,
  ...props
}) => {
  const [showPw, setShowPw] = useState(true);

  return (
    <View>
      {showTitle && (
        <Text
          style={{
            color: allColor.primaryTxt,
            fontFamily: allFont.medium,
            fontSize: 16,
            marginTop: hp(2),
            ...txtStyle,
          }}>
          {title}
          {isRequired && <Text style={{color: 'red'}}>*</Text>}
        </Text>
      )}

      <View style={[styles.inputView, styleView]}>
        <Image
          resizeMode="contain"
          source={icon}
          style={[styles.styleImg1, styleIcon]}
        />

        <View style={styles.styleLine} />
        <TextInput
          secureTextEntry={showPw}
          style={[styles.inputView1, styleInput]}
          {...props}
        />
        <TouchableOpacity onPress={() => setShowPw(!showPw)}>
          <Image
            resizeMode="contain"
            source={showPw ? allImage.Show : allImage.hide}
            style={[styles.styleImg1, {marginLeft: wp(3)}]}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default InputPassword;

const styles = StyleSheet.create({
  inputView: {
    ...globalStyle.txtInputStyle,
    marginTop: hp(1),
    ...globalStyle.itemInRow,
  },
  inputView1: {
    width: wp(64),
    fontFamily: allFont.regular,
    fontSize: 15,
  },
  styleImg1: {...globalStyle.imageSize(wp(6)), tintColor: allColor.primaryIcon},
  styleLine: {
    height: hp(4),
    borderColor: allColor.borderDarkColor,
    width: wp(0.5),
    backgroundColor: allColor.borderDarkColor,
    marginLeft: wp(3),
    marginRight: wp(2),
  },
});
