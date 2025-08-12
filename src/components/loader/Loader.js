import {globalStyle, allColor, allFont, allImage, globalTxt} from '@constants';
import React, {useState, useEffect, useRef} from 'react';
import {StyleSheet, Text, View, Animated} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

const Loader = () => {
  const animations = {
    one: useRef(new Animated.Value(0)).current,
    two: useRef(new Animated.Value(0)).current,
    three: useRef(new Animated.Value(0)).current,
  };

  const onAnimate = (animation, nextAnimation) => {
    Animated.sequence([
      Animated.timing(animation, {
        toValue: -8,
        duration: 300,
        useNativeDriver: true,
      }),

      Animated.timing(animation, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start();

    setTimeout(nextAnimation, 400);
  };

  const onStartAnimate = () => {
    const onThreeAnimation = () => {
      onAnimate(animations.three, () => {
        setTimeout(onStartAnimate, 600);
      });
    };
    const onTwoAnimation = () => {
      onAnimate(animations.two, onThreeAnimation);
    };
    onAnimate(animations.one, onTwoAnimation);
  };
  useEffect(() => {
    onStartAnimate();
  }, []);
  return (
    <View>
      <View style={styles.loaderView}>
        <Animated.View
          style={[
            styles.dotView,
            {
              transform: [{translateY: animations.one}],
              backgroundColor: '#2B99E3',
            },
          ]}
        />
        <Animated.View
          style={[
            styles.dotView,
            {
              transform: [{translateY: animations.two}],
              backgroundColor: '#0061A0',
            },
          ]}
        />
        <Animated.View
          style={[
            styles.dotView,
            {
              transform: [{translateY: animations.three}],
              backgroundColor: '#A4CE4E',
            },
          ]}
        />
      </View>
    </View>
  );
};

export default Loader;

const styles = StyleSheet.create({
  dotView: {
    height: wp(2.5),
    width: wp(2.5),
    borderRadius: wp(2.5),
  },
  loaderView: {
    ...globalStyle.spaceRowItem,
    width: wp(10),
  },
});
