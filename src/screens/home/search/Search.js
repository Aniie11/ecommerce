import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  FlatList,
  TextInput,
} from 'react-native';
import React, {useState} from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {allColor, allFont, allImage, globalStyle, globalTxt} from '@constants';

const Search = ({navigation}) => {
  return (
    <View style={globalStyle.globalBg}>
      <View style={styles.header}>
        <View style={styles.styleHeader1}>
          <TouchableOpacity
            //onPress={onPressSearch}
            style={globalStyle.itemInRow}>
            <View>
              <Image
                resizeMode="contain"
                source={allImage.search}
                style={globalStyle.imageSize(wp(5))}
              />
            </View>
            <TextInput placeholder="Search" style={styles.styleTxtInput} />
          </TouchableOpacity>

          <TouchableOpacity onPress={() => navigation.goBack(null)}>
            <Image
              resizeMode="contain"
              source={allImage.cross}
              style={globalStyle.imageSize(wp(5))}
            />
          </TouchableOpacity>
        </View>
      </View>

      <View style={globalStyle.flex1}>
        <FlatList
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{paddingBottom: hp(2)}}
          data={[0, 1, 2, 3, 4]}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({item, index}) => (
            <TouchableOpacity
              onPress={() => navigation.navigate('SearchItems')}
              style={styles.searchView}>
              <View style={[globalStyle.itemInRow, {flex: 1}]}>
                <Image
                  resizeMode="contain"
                  source={allImage.clockwise}
                  style={globalStyle.imageSize(wp(6))}
                />
                <Text style={styles.searchTxt}>Laptop</Text>
              </View>
              <Image
                resizeMode="contain"
                source={allImage.upLeft}
                style={globalStyle.imageSize(wp(5))}
              />
            </TouchableOpacity>
          )}
        />
      </View>
    </View>
  );
};

export default Search;

const styles = StyleSheet.create({
  header: {
    backgroundColor: allColor.theme,
    height: hp(10),
    paddingHorizontal: wp(4),
    ...globalStyle.itemInCenter,
  },
  styleHeader1: {
    ...globalStyle.txtInputStyle,
    ...globalStyle.spaceRowItem,
    backgroundColor: allColor.bg,
    borderRadius: wp(2),
    borderWidth: 0,
    height: hp(6),
  },
  styleTxtInput: {marginLeft: wp(2), width: wp(65)},
  searchView: {
    ...globalStyle.paddingV,
    ...globalStyle.spaceRowItem,
    ...globalStyle.bottomBorder,
  },
  searchTxt: {...globalTxt.regular(), marginLeft: wp(4)},
});
