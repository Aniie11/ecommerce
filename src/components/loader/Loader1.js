import {globalStyle, allColor, allFont, allImage, globalTxt} from '@constants';
import React, {useState, useEffect, useRef} from 'react';
import {StyleSheet, Text, View, Animated} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

const Loader1 = () => {
  const animations = {
    one: useRef(new Animated.Value(0)).current,
    two: useRef(new Animated.Value(0)).current,
    three: useRef(new Animated.Value(0)).current,
  };

  // const onStartAnimate = () => {
  //   firstDotUp()
  // };

  const firstDotUp = () => {
    Animated.sequence([
      Animated.timing(animations.one, {
        toValue: -15,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start(() => firstDotDown());
  };

  const firstDotDown = () => {
    Animated.sequence([
      Animated.timing(animations.one, {
        toValue: 0,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start(() => {
      secondDotUp();
    });
  };

  const secondDotUp = () => {
    // ref2 = !ref2;
    Animated.sequence([
      // Animated.delay(400),
      Animated.timing(animations.two, {
        toValue: -15,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start(() => {
      secondDotDown();
    });
  };

  const secondDotDown = () => {
    Animated.sequence([
      Animated.timing(animations.two, {
        toValue: 0,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start(() => {
      thirdDotUp();
    });
  };

  const thirdDotUp = () => {
    Animated.sequence([
      Animated.timing(animations.three, {
        toValue: -15,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start(() => {
      thirdDotDown();
    });
  };

  const thirdDotDown = () => {
    Animated.sequence([
      Animated.timing(animations.three, {
        toValue: 0,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start(() => {
      firstDotUp();
    });
  };

  useEffect(() => {
    firstDotUp();
  }, []);

  return (
    <View
      style={{
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
      }}>
      <Animated.View
        style={{
          transform: [{translateY: animations.one}],
          height: wp(8),
          width: wp(8),
          borderRadius: wp(8),
          backgroundColor: 'red',
        }}
      />
      <Animated.View
        style={{
          transform: [{translateY: animations.two}],

          height: wp(8),
          width: wp(8),
          borderRadius: wp(8),
          backgroundColor: 'black',
          marginHorizontal: wp(2),
        }}
      />
      <Animated.View
        style={{
          transform: [{translateY: animations.three}],

          height: wp(8),
          width: wp(8),
          borderRadius: wp(8),
          backgroundColor: 'blue',
        }}
      />
    </View>
  );
};

export default Loader1;

const styles = StyleSheet.create({});
