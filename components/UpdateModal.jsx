import {Modal, Pressable, Text, View, StyleSheet, Linking} from 'react-native';
import {useState, useEffect} from 'react';
import VersionInfo from 'react-native-version-info';
import checkVersion from 'react-native-store-version';


export default function UpdateModal() {
      const [updateModalVisible, setUpdateModalVisible] = useState(false);

    useEffect(() => {
        const init = async () => {
          try {
            const check = await checkVersion({
              version: VersionInfo.appVersion,
              iosStoreURL: 'ios app store url',
              androidStoreURL:
                'https://play.google.com/store/apps/details?id=com.ecombooks',
              country: 'jp', // default value is 'jp'
            });
            console.log("Device app version:",VersionInfo.appVersion)
            console.log("Latest app store version:",check.remote)
            console.log(check.result);
    
            if (check.result === 'new') {
              setUpdateModalVisible(true);
            }
          } catch (e) {
            console.log(e);
          }
        };
    
        init();
      }, []);

    const handleUpdatePress = () => {
        const playStoreUrl = 'https://play.google.com/store/apps/details?id=com.ecombooks';
        Linking.openURL(playStoreUrl).catch(err =>
          console.error("Couldn't open Play Store link:", err),
        );
      };
  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={updateModalVisible}>
      <View style={styles.modalContainer}>
        <View style={styles.modalContent}>
          <Text style={styles.modalTitle}>Update Available!</Text>
          <Text style={styles.modalText}>A new version of the app is available. Please update to the latest version to enjoy the latest features and improvements.</Text>
          <Pressable style={styles.buttonUpdate} onPress={handleUpdatePress}>
            <Text style={styles.buttonText}>Update now</Text>
          </Pressable>
          <Pressable style={styles.buttonClose} onPress={() => setUpdateModalVisible(false)}>
            <Text style={styles.buttonText}>Update later</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    width: '80%',
    padding: 20,
    backgroundColor: 'white',
    borderRadius: 25,
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  modalText: {
    fontSize: 15,
    marginBottom: 10,
    textAlign: 'center',
  },
  buttonUpdate: {
    marginTop: 10,
    paddingVertical: 10,
    paddingHorizontal: 10,
    backgroundColor: '#00bfa5',
    borderRadius: 5,
  },
  buttonClose: {
    marginTop: 10,
    paddingVertical: 10,
    paddingHorizontal: 10,
    backgroundColor: '#ff404d',
    borderRadius: 5,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
  },
});