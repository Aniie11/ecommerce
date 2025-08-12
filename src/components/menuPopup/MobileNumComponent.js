import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  TextInput,
  ScrollView,
  FlatList,
} from 'react-native';
import React, {useState} from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {allColor, allFont, allImage, globalStyle, globalTxt} from '@constants';
import {
  Menu,
  MenuOptions,
  MenuOption,
  MenuTrigger,
} from 'react-native-popup-menu';
import CircleWithIcon from '@components/viewStyle/CircleWithIcon';

const MobileNumComponent = ({
  data = [],
  onSelect,
  selectedValue,
  title = 'Phone Number',
  styleMenu,
  styleMenu2,
  styleMenu1,
  styleMenuTxt,
  styleMenuContainer,
  showTick = false,
  showIcon = false,
  isRequired = false,
  props,
}) => {
  const [code, setCode] = useState({
    flagIcon: selectedValue.flagIcon,
    code: selectedValue.code,
  });
  return (
    <View>
      <Text style={styles.menuTitleTxt}>
        {title}
        {isRequired && <Text style={globalTxt.redTxt}>*</Text>}
      </Text>

      <View style={[styles.menuContainer, {...styleMenuContainer}]}>
        <Menu>
          <MenuTrigger>
            <View style={[styles.styleMenu, {...styleMenu}]}>
              <Image
                resizeMode="contain"
                source={code.flagIcon}
                style={[globalStyle.imageSize(wp(5)), {marginLeft: wp(1)}]}
              />
              <View style={{width: wp(10)}}>
                <Text style={styles.styleMenuTxt}>+{code.code}</Text>
              </View>
              {/*        <Image
                source={allImage.dropDown}
                resizeMode="contain"
                style={globalStyle.imageSize(wp(4))}
  /> */}
            </View>
          </MenuTrigger>

          <MenuOptions
            optionsContainerStyle={[styles.styleMenu1, {...styleMenu1}]}>
            <FlatList
              contentContainerStyle={{paddingBottom: hp(2)}}
              data={data}
              keyExtractor={(item, index) => index.toString()}
              renderItem={({item, index}) => (
                <View>
                  <MenuOption
                    onSelect={() => {
                      setCode({
                        flagIcon: item.flagIcon,
                        code: item.code,
                      });
                      onSelect(item);
                    }}
                    key={index}>
                    <View style={[styles.styleMenu2, {...styleMenu2}]}>
                      <Image
                        resizeMode="contain"
                        source={item.flagIcon}
                        style={globalStyle.imageSize(wp(5))}
                      />
                      <Text style={[styles.styleMenuTxt1, {...styleMenuTxt}]}>
                        {item.code}
                      </Text>
                    </View>
                  </MenuOption>
                </View>
              )}
            />
          </MenuOptions>
        </Menu>

        <View style={styles.menuBorder} />

        <TextInput
          placeholder="Enter your number"
          keyboardType="phone-pad"
          style={styles.menuTxtInput}
          {...props}
        />
        {showIcon && (
          <View>
            {showTick ? (
              <CircleWithIcon
                icon={allImage.tick}
                styleView={styles.tickView}
                styleIcon={styles.styleTick}
              />
            ) : (
              <Image
                resizeMode="contain"
                source={allImage.info}
                style={{
                  tintColor: allColor.red,
                  ...globalStyle.imageSize(wp(5)),
                }}
              />
            )}
          </View>
        )}
      </View>
    </View>
  );
};

export default MobileNumComponent;

const styles = StyleSheet.create({
  menuTitleTxt: {
    ...globalTxt.medium(16),
    marginTop: hp(2),
    color: allColor.primaryTxt,
  },
  menuContainer: {
    ...globalStyle.itemInRow,
    borderWidth: 1,
    marginTop: hp(1),
    borderRadius: wp(2),
    borderColor: allColor.borderColor,
  },
  styleMenu: {
    height: hp(7),
    paddingHorizontal: wp(2),
    width: wp(20),
    ...globalStyle.spaceRowItem,
  },
  styleMenu1: {
    marginTop: hp(7),
    width: wp(23),
    height: hp(15),
  },
  styleMenu2: {
    height: hp(3.5),
    ...globalStyle.itemInRow,
    paddingHorizontal: wp(2),
  },
  styleMenuTxt: {
    fontFamily: allFont.regular,
    fontSize: 15,
  },
  styleMenuTxt1: {
    fontFamily: allFont.regular,
    fontSize: 15,
    marginLeft: wp(1),
  },
  menuBorder: {
    height: hp(3),
    width: wp(0.01),
    borderWidth: 0.5,
    backgroundColor: allColor.borderColor,
    borderColor: allColor.borderColor,
  },
  menuTxtInput: {
    paddingHorizontal: wp(3),
    width: wp(55),
    fontSize: wp(3.4),
    marginLeft: wp(2),
    ...globalTxt.regular(15),
  },
  tickView: {
    backgroundColor: allColor.secondaryBtnColor,
    ...globalStyle.circlePanelAtWidth(wp(4.2)),
    marginLeft: wp(4),
  },
  styleTick: {
    tintColor: 'white',
    ...globalStyle.imageSize(wp(2.5)),
  },
});
