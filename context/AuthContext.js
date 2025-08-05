import {useState, useEffect, createContext} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Loader from '../screens/Loader';

export const AuthContext = createContext();

export function AuthProvider({children}) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userID, setUserID] = useState();
  const [linkedAccounts, setLinkedAccounts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [marketPlace, setMarketPlace] = useState(null);

  useEffect(() => {
    const loadAuthData = async () => {
      const storedUserData = await AsyncStorage.getItem('userData');
      if (storedUserData) {
        const {userID} = JSON.parse(storedUserData);
        setUserID(userID);
        setIsLoggedIn(true);
      }
      const storedLinkedAccounts = await AsyncStorage.getItem('linkedAccounts');
      if (storedLinkedAccounts) {
        setLinkedAccounts(JSON.parse(storedLinkedAccounts));
      }

      setIsLoading(false);
    };

    loadAuthData();
  }, []);

  useEffect(() => {
    const loadMarketPlace = async () => {
      const storedMarketPlace = await AsyncStorage.getItem('marketPlace');
      if (storedMarketPlace) setMarketPlace(storedMarketPlace);
    };
    loadMarketPlace();
  }, []);

  useEffect(() => {
    if (marketPlace) {
      AsyncStorage.setItem('marketPlace', marketPlace);
    }
  }, [marketPlace]);
  if (isLoading) {
    return <Loader />;
  }

  const login = async (userID) => {
    const userData = {userID};
    await AsyncStorage.setItem('userData', JSON.stringify(userData));
    setUserID(userID);
    setIsLoggedIn(true);
  };

  const logout = async () => {
    try {
      await AsyncStorage.multiRemove(['userData', 'marketPlace']);
      setUserID(null);
      setMarketPlace(null);
      setLinkedAccounts([]);
      setIsLoggedIn(false);
    } catch (error) {
      console.error('Error during logout:', error);
    }
  };

  const saveLinkedAccounts = async accounts => {
    try {
      setLinkedAccounts(accounts);
      await AsyncStorage.setItem('linkedAccounts', JSON.stringify(accounts));
    } catch (error) {
      console.error('Error saving linked accounts to AsyncStorage', error);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        isLoggedIn,
        userID,
        login,
        logout,
        saveLinkedAccounts,
        marketPlace,
        setMarketPlace,
        linkedAccounts,
        setLinkedAccounts,
      }}>
      {children}
    </AuthContext.Provider>
  );
}
