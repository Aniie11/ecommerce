import {allColor, globalStyle} from '@constants';
import React, {useState} from 'react';
import {View, Text, Image, ActivityIndicator} from 'react-native';

const ImageWithLoading = props => {
  const [isLoading, setLoading] = useState(true);
  return (
    <View style={globalStyle.itemInCenter}>
      <Image
        onLoadStart={() => setLoading(true)}
        onLoadEnd={() => setLoading(false)}
        {...props}
      />
      {isLoading && (
        <View
          style={{
            left: 0,
            right: 0,
            alignItems: 'center',
            zIndex: 999999,
            position: 'absolute',
          }}>
          <ActivityIndicator
            size="small"
            color={props.color ? '#fff' : allColor.theme}></ActivityIndicator>
        </View>
      )}
    </View>
  );
};
export default ImageWithLoading;
