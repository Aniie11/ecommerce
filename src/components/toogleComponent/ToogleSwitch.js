import {StyleSheet, Text, View, Image, TouchableOpacity} from 'react-native';
import React, {useState} from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {globalStyle, allColor, allFont, allImage, globalTxt} from '@constants';
import ToggleSwitch from 'toggle-switch-react-native';

const ToogleSwitch = ({title, onSelect, styleView}) => {
  const [isToogleSwitch, setIsToogleSwitch] = useState(false);
  return (
    <View style={[styles.container, {...styleView}]}>
      <View style={{flex: 0.9}}>
        <Text style={[globalTxt.regular(), {color: allColor.primaryTxt}]}>
          {title}
        </Text>
      </View>

      <ToggleSwitch
        size="small"
        isOn={isToogleSwitch}
        onColor={allColor.btnColor}
        offColor={allColor.lightGrey}
        onToggle={() => {
          onSelect(!isToogleSwitch);
          setIsToogleSwitch(!isToogleSwitch);
        }}
      />
    </View>
  );
};

export default ToogleSwitch;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    //  marginTop: hp(3),
  },
});
