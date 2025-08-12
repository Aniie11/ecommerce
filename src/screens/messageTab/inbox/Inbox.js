import InboxCard from '@components/card/InboxCard';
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

const Inbox = ({navigation}) => {
  return (
    <View style={globalStyle.globalBg}>
      <TabHeader
        title={'Messages'}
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
              <InboxCard onPress={() => navigation.navigate('ChatScreen')} />
            </View>
          )}
        />
      </View>
    </View>
  );
};

export default Inbox;

const styles = StyleSheet.create({});
