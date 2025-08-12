import {StyleSheet, Text, View, Image, TouchableOpacity} from 'react-native';
import React, {useState} from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {allColor, allFont, allImage, globalStyle, globalTxt} from '@constants';

const ChooseOptions = ({data = [], isData = true, txt, onSelect}) => {
  const [chooseOption, setChooseOption] = useState();
  const [chooseOption1, setChooseOption1] = useState();

  return (
    <View>
      {isData ? (
        <View>
          {data.map((item, index) => (
            <TouchableOpacity
              onPress={() => setChooseOption(item)}
              key={index}
              style={[
                {
                  backgroundColor:
                    chooseOption === item
                      ? allColor.fadedGreen
                      : allColor.inputBg,
                  borderWidth: chooseOption === item ? 1 : 0,
                },
                styles.styleView,
              ]}>
              <Text style={globalTxt.regular()}>{item}</Text>
              {chooseOption === item && (
                <Image
                  resizeMode="contain"
                  source={allImage.checkcircle}
                  style={globalStyle.imageSize(wp(6))}
                />
              )}
            </TouchableOpacity>
          ))}
        </View>
      ) : (
        <TouchableOpacity
          onPress={() => {
            setChooseOption1(!chooseOption1);
            // onSelect(!chooseOption1);
          }}
          style={[
            {
              backgroundColor: chooseOption1
                ? allColor.fadedGreen
                : allColor.inputBg,
              borderWidth: chooseOption1 ? 1 : 0,
            },
            styles.styleView,
          ]}>
          <Text style={globalTxt.regular()}>{txt}</Text>
          {chooseOption1 && (
            <Image
              resizeMode="contain"
              source={allImage.checkcircle}
              style={globalStyle.imageSize(wp(6))}
            />
          )}
        </TouchableOpacity>
      )}
    </View>
  );
};

export default ChooseOptions;

const styles = StyleSheet.create({
  styleView: {
    borderColor: allColor.secondary,
    height: hp(8),
    width: wp(92),
    borderRadius: wp(2),
    marginTop: hp(2.5),
    ...globalStyle.spaceRowItem,
    paddingHorizontal: wp(4),
  },
});
