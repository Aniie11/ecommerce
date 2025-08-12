import AllProductCard from '@components/card/AllProductCard';
import FavouriteCard from '@components/card/FavouriteCard';
import SuggestedProductCard from '@components/card/SuggestedProductCard';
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
  FlatList,
  TextInput,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

const Favourite = ({navigation}) => {
  return (
    <View style={globalStyle.globalBg}>
      <TabHeader
        title={'Favourite'}
        onpressRightImg={() => navigation.navigate('Notification')}
        onpressSideImg={() => navigation.navigate('MyCart')}
      />
      <View style={globalStyle.flex1}>
        <FlatList
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{paddingBottom: hp(2)}}
          data={[1, 2, 3]}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({item, index}) => (
            <View>
              <FavouriteCard
              // onPress={() => navigation.navigate('ChatScreen')}
              />
            </View>
          )}
          ListFooterComponent={() => (
            <View style={globalStyle.marginH}>
              <Text
                style={{
                  color: allColor.primaryTxt,
                  ...globalTxt.medium(),
                  textAlign: 'center',
                  marginTop: hp(3),
                }}>
                You may also like
              </Text>
              <FlatList
                numColumns={2}
                showsVerticalScrollIndicator={false}
                data={[1, 2, 3, 4]}
                keyExtractor={(item, index) => index.toString()}
                renderItem={({item, index}) => (
                  <SuggestedProductCard
                    styleView={{marginLeft: index % 2 === 1 ? wp(4) : wp(0)}}
                  />
                )}
              />
            </View>
          )}
        />
      </View>
    </View>
  );
};

export default Favourite;

const styles = StyleSheet.create({});
