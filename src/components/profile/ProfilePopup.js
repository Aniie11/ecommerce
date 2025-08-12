import React, {useState} from 'react';
import {StyleSheet, Text, View, Image, FlatList} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {
  Menu,
  MenuOptions,
  MenuOption,
  MenuTrigger,
} from 'react-native-popup-menu';
import {allColor, allFont, allImage, globalStyle, globalTxt} from '@constants';

const ProfilePopup = ({
  data = [],
  onSelect,
  selectedValue,
  title,
  styleView,
  styleTxt,
  styleMenu2,
  styleMenu1,
  styleMenuTxt,
  showTitle = true,
  icon = allImage.location,
  icon1 = allImage.down,
  isRequired = false,
}) => {
  return (
    <View>
      {showTitle && (
        <Text style={styles.styleTxt}>
          {title} {isRequired && <Text style={{color: 'red'}}>*</Text>}
        </Text>
      )}
      <Menu>
        <MenuTrigger>
          <View style={[styles.styleMenu, {...styleView}]}>
            <View style={globalStyle.itemInRow}>
              <Image
                resizeMode="contain"
                source={icon}
                style={globalStyle.imageSize()}
              />
              <View style={{flex: 0.9, marginLeft: wp(2)}}>
                <Text style={[styles.styleMenuTxt, {...styleTxt}]}>
                  {selectedValue}
                </Text>
              </View>
            </View>
            <Image
              resizeMode="contain"
              source={icon1}
              style={globalStyle.imageSize()}
            />
          </View>
        </MenuTrigger>
        <MenuOptions
          optionsContainerStyle={[styles.styleMenu1, {...styleMenu1}]}>
          <FlatList
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{paddingBottom: hp(2)}}
            data={data}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({item, index}) => (
              <View>
                <MenuOption onSelect={() => onSelect(item)} key={index}>
                  <View style={[styles.styleMenu2, {...styleMenu2}]}>
                    <Text style={[styles.styleMenuTxt2, {...styleMenuTxt}]}>
                      {item}
                    </Text>
                  </View>
                </MenuOption>
              </View>
            )}
          />
        </MenuOptions>
      </Menu>
    </View>
  );
};

export default ProfilePopup;

const styles = StyleSheet.create({
  styleMenu: {
    height: hp(7),
    width: wp(92),
    borderRadius: wp(2),
    marginTop: hp(1),
    borderColor: allColor.borderColor,
    borderBottomWidth: 1,
    ...globalStyle.spaceRowItem,
    backgroundColor: 'white',
  },

  styleMenuTxt: {
    fontFamily: allFont.regular,
    marginLeft: wp(2),
    fontSize: 16,
    color: allColor.primaryTxt,
  },

  styleMenu1: {
    marginTop: hp(8),
    width: wp(92),
    height: hp(20),
  },
  styleMenu2: {
    height: hp(3),
    borderBottomWidth: 1,
    borderColor: allColor.borderColor,
    marginTop: hp(1),
    paddingLeft: wp(4),
  },
  styleMenuTxt2: {
    fontFamily: allFont.regular,
    fontSize: wp(3.2),
  },
  styleTxt: {
    marginTop: hp(2),
    fontFamily: allFont.regular,
    fontSize: 14,
    color: allColor.primaryTxt,
  },
});
