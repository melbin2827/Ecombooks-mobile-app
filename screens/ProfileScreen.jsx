import {useContext} from 'react';
import {View, Text, StyleSheet, FlatList, Pressable} from 'react-native';
import {AuthContext} from '../context/AuthContext';
// import RNRestart from 'react-native-restart';

export default function ProfileScreen() {
  const {logout, linkedAccounts} = useContext(AuthContext);

  return (
    <View style={styles.container}>
      <View style={styles.profileContainer}>
        <Text style={styles.header}>Linked Accounts:</Text>
        {linkedAccounts.length > 0 && (
          <View style={styles.accountSection}>
            <FlatList
              data={linkedAccounts}
              keyExtractor={item => item.id.toString()}
              renderItem={({item}) => (
                <View style={styles.accountContainer}>
                  <Text style={styles.accountEmail}>{item.email}</Text>
                </View>
              )}
            />
          </View>
        )}

      </View>
      <Pressable onPress={logout} style={styles.logoutButton}>
          <Text style={styles.logoutText}>Log Out</Text>
        </Pressable>

      <Text style={styles.footerText}>
        Copyright © 2024-25 Orderificecom Books Private Limited All Rights
        Reserved.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    padding: 20,
  },
  profileContainer: {
    backgroundColor: '#ffffff',
    padding: 20,
    borderRadius: 15,
    width: '100%',
    maxWidth: 400,
    maxHeight: 400,
    alignItems: 'center',
    marginTop: 50,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 12,
    shadowOffset: {width: 0, height: 6},
    elevation: 6,
  },
  header: {
    fontSize: 18,
    color: '#333',
    fontWeight: 'bold',
  },
  accountSection: {
    width: '100%',
    height: '85%',
    marginTop: 20,
  },
  accountsHeading: {
    fontSize: 14,
    color: '#333',
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'left',
    width: '100%',
  },
  accountContainer: {
    padding: 15,
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
    marginVertical: 5,
    borderColor: '#ddd',
    borderWidth: 1,
    width: '100%',
  },
  accountEmail: {
    fontSize: 16,
    color: '#555',
  },
  logoutButton: {
    position: 'absolute',
    bottom: 90,
    backgroundColor: '#ff4d4d',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
    width: '100%',
    maxWidth: 300,
  },
  logoutText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  footerText: {
    position: 'absolute',
    bottom: 40,
    fontSize: 11,
    color: '#777',
    textAlign: 'center',
  },
  // resetButtonContainer: {
  //   position: 'absolute',
  //   bottom: 20,
  //   alignSelf: 'center',
  // },
  // resetButton: {
  //   backgroundColor: '#ff4d4d',
  //   paddingVertical: 12,
  //   paddingHorizontal: 30,
  //   borderRadius: 25,
  //   elevation: 3,
  // },
  // resetButtonText: {
  //   color: 'white',
  //   fontWeight: '600',
  //   fontSize: 16,
  // },
});
