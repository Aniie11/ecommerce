import CircleWithIcon from '@components/viewStyle/CircleWithIcon';
import React, {useState, useRef} from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  TextInput,
  ScrollView,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {
  allColor,
  allImage,
  globalStyle,
  globalTxt,
  allFont,
} from '../../../constants';

const ChatScreen = ({navigation}) => {
  const [selectCategory, setSelectCategory] = useState('');

  return (
    <View style={globalStyle.globalBg}>
      <View style={styles.container}>
        <View style={globalStyle.itemInRow}>
          <TouchableOpacity onPress={() => navigation.goBack(null)}>
            <Image
              resizeMode="contain"
              style={[globalStyle.imageSize(wp(6)), {tintColor: 'white'}]}
              source={allImage.back}
            />
          </TouchableOpacity>
          <View style={styles.container1}>
            <Image source={allImage.personImg} style={styles.styleImg} />
            <View>
              <Text style={styles.styleTxt}>Wade Wren</Text>
              <View style={globalStyle.itemInRow}>
                <View style={styles.container2} />
                <Text style={styles.styleTxt1}>Online</Text>
              </View>
            </View>
          </View>
        </View>
        <TouchableOpacity>
          <Image
            resizeMode="contain"
            style={[globalStyle.imageSize(wp(6)), {tintColor: 'white'}]}
            source={allImage.menuDot}
          />
        </TouchableOpacity>
      </View>

      <View style={styles.bottomView}>
        <View style={styles.styleBottom}>
          <View style={styles.row}>
            <ScrollView
              horizontal={true}
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{paddingRight: wp(4)}}>
              {[
                'Track my order',
                'How to proceed payment',
                'How to place order',
                'How to return an item',
              ].map((item, index) => (
                <TouchableOpacity
                  onPress={() => setSelectCategory(item)}
                  key={index}
                  style={[
                    styles.listView,
                    {
                      backgroundColor:
                        selectCategory === item ? allColor.theme : '#F1F4F9',
                    },
                  ]}>
                  <Text
                    style={{
                      color:
                        selectCategory === item ? 'white' : allColor.primaryTxt,
                      ...globalTxt.medium(14),
                    }}>
                    {item}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>

          <View style={[globalStyle.spaceRowItem, {paddingHorizontal: wp(4)}]}>
            <CircleWithIcon
              icon={allImage.add}
              styleView={styles.circleView}
              styleIcon={{
                ...globalStyle.imageSize(wp(3.5)),
                tintColor: 'white',
              }}
            />
            <View
              style={{
                ...globalStyle.spaceRowItem,
                ...globalStyle.styleBorder,
                borderRadius: wp(2),
                width: wp(65),
                paddingHorizontal: wp(2),
              }}>
              <View style={globalStyle.itemInRow}>
                <Image
                  resizeMode="contain"
                  source={allImage.smile}
                  style={globalStyle.imageSize(wp(6))}
                />
                <TextInput
                  placeholder="Your Message.."
                  style={styles.styleTxtInput}
                />
              </View>

              <CircleWithIcon
                icon={allImage.send}
                styleView={styles.circleView}
                styleIcon={globalStyle.imageSize(wp(3))}
              />
            </View>

            <View style={globalStyle.itemInRow}>
              <Image
                resizeMode="contain"
                source={allImage.cam}
                style={[globalStyle.imageSize(wp(6)), {marginLeft: wp(2)}]}
              />
              <Image
                resizeMode="contain"
                source={allImage.mic}
                style={[globalStyle.imageSize(wp(5)), {marginLeft: wp(2)}]}
              />
            </View>
          </View>
        </View>
      </View>
    </View>
  );
};

export default ChatScreen;

const styles = StyleSheet.create({
  container: {
    height: hp(9),
    width: wp(100),
    paddingHorizontal: wp(4),
    backgroundColor: allColor.theme,
    ...globalStyle.spaceRowItem,
  },
  container1: {marginLeft: wp(4), ...globalStyle.itemInRow},
  styleImg: {
    ...globalStyle.circlePanelAtWidth(wp(11)),
    marginRight: wp(3),
  },
  styleTxt: {
    color: 'white',
    fontFamily: allFont.medium,
    marginBottom: hp(0.5),
    fontSize: 16,
  },
  container2: {
    backgroundColor: allColor.secondary,
    ...globalStyle.circlePanelAtWidth(wp(2)),
  },
  styleTxt1: {
    color: 'white',
    fontFamily: allFont.regular,
    marginLeft: wp(2),
    fontSize: 14,
  },

  bottomView: {flex: 1, justifyContent: 'flex-end'},
  styleBottom: {
    backgroundColor: 'white',
    borderTopWidth: 1,
    borderColor: allColor.borderColor,
    paddingVertical: hp(2),
  },
  circleView: {
    backgroundColor: '#6979F8',
    borderWidth: 0,
    ...globalStyle.circlePanelAtWidth(wp(6)),
  },
  styleTxtInput: {marginLeft: wp(2), width: wp(43)},
  row: {flexDirection: 'row', marginBottom: hp(2)},
  listView: {
    ...globalStyle.itemInCenter,
    borderRadius: wp(2),
    height: hp(4.5),
    paddingHorizontal: wp(4),
    marginLeft: wp(4),
  },
});
