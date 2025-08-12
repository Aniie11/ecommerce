import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  ScrollView,
  TextInput,
  FlatList,
  Modal,
} from 'react-native';
import React, {useState, useEffect} from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {globalStyle, allColor, allFont, allImage, globalTxt} from '@constants';
import LinearGradient from 'react-native-linear-gradient';

const GradientView = ({}) => {
  return (
    <LinearGradient
      colors={['#FF0013', '#5928E5 ']}
      style={{
        ...globalStyle.itemInCenter,
        borderRadius: wp(6),
        height: hp(5),
        flex: 1,
      }}>
      <Text style={{}}>Sign in with Facebook</Text>
    </LinearGradient>
  );
};

export default GradientView;

const styles = StyleSheet.create({});
