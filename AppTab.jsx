import {StyleSheet, TouchableOpacity, SafeAreaView} from 'react-native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {enableScreens} from 'react-native-screens';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import ScanReturn from './screens/ScanReturn';
import Table from './screens/Table';
import SFK from './screens/SFKStack';
import { AuthContext } from './context/AuthContext';

import { useState, useContext } from 'react';


enableScreens();

const Tab = createBottomTabNavigator();

const images = {
  ajio: require('./assets/ajio.png'),
  flipkart: require('./assets/flipkart.png'),
  amazon: require('./assets/amazon.png'),
  meesho: require('./assets/meesho.png'),
  myntra: require('./assets/myntra.png'),
  snapdeal: require('./assets/snapdeal.png'),
};



export default function AppTab() {
    const [modalVisible, setModalVisible] = useState(false);
    const [modalType, setModalType] = useState(null);

    const imagePicker = () => {
      return images[marketPlace] || null;
    };
    
    const {
        marketPlace,
      } = useContext(AuthContext);

    const handleMarketPlace = () => {
      setModalType('marketPlace');
      setModalVisible(true);
    };
  return (
    <SafeAreaView style={styles.container}>
      <Tab.Navigator
        screenOptions={({navigation}) => ({
          headerTitleAlign: 'left',
          headerRight: () => (
            <TouchableOpacity onPress={() => navigation.navigate('Profile')}>
              <Icon
                name="account-circle"
                size={30}
                color="black"
                style={{marginRight: 10}}
              />
            </TouchableOpacity>
          ),
        })}>
        <Tab.Screen
  name="Scan AWB"
  options={{
    tabBarIcon: ({ color, size }) => (
      <Icon name="barcode-scan" size={size} color={color} />
    ),
  }}
>
  {() => (
    <ScanReturn
      imagePicker={imagePicker}
      handleMarketPlace={handleMarketPlace}
      modalVisible={modalVisible}
      setModalVisible={setModalVisible}
      modalType={modalType}
      setModalType={setModalType}
    />
  )}
</Tab.Screen>

<Tab.Screen
  name="Manual returns"
  options={{
    tabBarIcon: ({ color, size }) => (
      <Icon name="table" size={size} color={color} />
    ),
  }}
>
  {() => (
    <Table
      imagePicker={imagePicker}
      handleMarketPlace={handleMarketPlace}
    />
  )}
</Tab.Screen>

{marketPlace === 'meesho' && (
  <Tab.Screen
    name="SFK"
    options={{
      tabBarIcon: ({ color, size }) => (
        <Icon name="ticket-confirmation" size={size} color={color} />
      ),
    }}
  >
    {() => (
      <SFK />
    )}
  </Tab.Screen>
)}


      </Tab.Navigator>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
});
