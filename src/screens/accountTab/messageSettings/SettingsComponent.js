import {StyleSheet, Text, View, Image, TouchableOpacity} from 'react-native';
import React, {useState} from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {globalStyle, allColor, allFont, allImage, globalTxt} from '@constants';
import ToggleSwitch from 'toggle-switch-react-native';

const SettingsComponent = ({
  title,
  txt,
  onSelect,
  styleView,
  showSubTxt = true,
}) => {
  const [isToogleSwitch, setIsToogleSwitch] = useState(false);
  return (
    <View style={[styles.container, {...styleView}]}>
      <View style={{width: wp(72)}}>
        <Text style={globalTxt.medium()}>{title}</Text>
        {showSubTxt && <Text style={styles.styleTxt1}>{txt}</Text>}
      </View>

      <ToggleSwitch
        size="small"
        isOn={isToogleSwitch}
        onColor={allColor.secondary}
        offColor={allColor.lightGrey}
        onToggle={() => {
          onSelect(!isToogleSwitch);
          setIsToogleSwitch(!isToogleSwitch);
        }}
      />
    </View>
  );
};

export default SettingsComponent;

const styles = StyleSheet.create({
  container: {
    ...globalStyle.spaceRowItem,
    ...globalStyle.paddingV,
    borderBottomWidth: 1,
    borderColor: allColor.borderColor,
    backgroundColor: 'white',
  },

  styleTxt1: {
    ...globalTxt.regular(14),
    color: allColor.primaryTxt,
  },
});
