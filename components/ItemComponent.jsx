import {Image, Text, StyleSheet, Pressable} from 'react-native';

export default function ItemComponent({
  name,
  image,
  setMarketPlace,
  setModalVisible,
  setAWB,
}) {
  const handlePress = () => {
    setMarketPlace(name);
    setModalVisible(false);
    setAWB(null);
  };
  return (
    <Pressable style={styles.itemContainer} onPress={handlePress}>
      <Image source={image} style={styles.image} resizeMode="contain" />
      <Text style={styles.text}>{name}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  itemContainer: {
    alignItems: 'center',
    margin: 10,
    width: 90,
  },
  image: {
    width: 50,
    height: 50,
  },
  text: {
    marginTop: 5,
    textAlign: 'center',
    fontSize: 14,
    color: 'black',
  },
});
