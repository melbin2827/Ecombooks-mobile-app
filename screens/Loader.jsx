import React from 'react';
import {View, Image, StyleSheet} from 'react-native';

export default function Loader() {
  return (
    <View style={styles.container}>
      <Image source={require('../assets/Ecombooks.png')} style={styles.image} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  image: {
    width: 250,
    height: 150,
    resizeMode: 'contain',
  },
});
