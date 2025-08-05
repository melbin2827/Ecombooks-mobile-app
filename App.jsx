import './gesture-handler';
import {
  StyleSheet,
  View,
  PermissionsAndroid,
  Platform,
  Alert,
} from 'react-native';
import {NavigationContainer} from '@react-navigation/native';
import {createStackNavigator} from '@react-navigation/stack';
import {enableScreens} from 'react-native-screens';
import {useContext, useEffect} from 'react';
import {AuthContext} from './context/AuthContext';
import Login from './screens/Login';
import AppTab from './AppTab';
import ProfileScreen from './screens/ProfileScreen';
import {AuthProvider} from './context/AuthContext';
import UpdateModal from './components/UpdateModal';

enableScreens();

const Stack = createStackNavigator();
export default function App() {
  return (
    <AuthProvider>
      <AppContent/>
    </AuthProvider>
  );
}

function AppContent() {
  const {isLoggedIn} = useContext(AuthContext);
  const requestCameraPermission = async () => {
    try {
      if (Platform.OS === 'android') {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.CAMERA,
          {
            title: 'Camera Permission',
            message:
              'This app needs access to your camera to scan return packages.',
            buttonNeutral: 'Ask Me Later',
            buttonNegative: 'Cancel',
            buttonPositive: 'OK',
          },
        );

        if (granted === PermissionsAndroid.RESULTS.GRANTED) {
        } else {
          Alert.alert(
            'Permission Denied',
            'Camera access is required for this app.',
            [{text: 'OK'}],
          );
        }
      }
    } catch (err) {
      console.warn(err);
    }
  };

  useEffect(() => {
    requestCameraPermission();
  }, []);

  return (
    <View style={styles.container}>
      <NavigationContainer>
        {isLoggedIn ? (
          <Stack.Navigator>
            <Stack.Screen
              name="Logged In"
              component={AppTab}
              options={{headerShown: false}}
            />
            <Stack.Screen name="Profile" component={ProfileScreen} />
          </Stack.Navigator>
        ) : (
          <Stack.Navigator>
            <Stack.Screen
              name="Log In"
              component={Login}
              options={{headerShown: false}}
            />
          </Stack.Navigator>
        )}
      </NavigationContainer>
      <UpdateModal/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
