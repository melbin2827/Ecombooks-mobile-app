import {useState, useEffect, useContext, useCallback} from 'react';
import {View, Text, StyleSheet, Pressable, Image} from 'react-native';
import {fetchAWBData} from '../utils/fetchAWBData';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {launchCamera} from 'react-native-image-picker';
import {AuthContext} from '../context/AuthContext';
import ScanReturnModal from '../components/SRModal';
import ScanReturnTable from '../components/SRTable';
import {recognizeText} from '../utils/recognizeText';

export default function ScanReturn({imagePicker, handleMarketPlace,modalVisible, setModalVisible, modalType, setModalType}) {
  const [AWB, setAWB] = useState(null);
  const [orderId, setOrderId] = useState(null);
  const [quantity, setQuantity] = useState();
  const [error, setError] = useState(null);
  const [serialNumber, setSerialNumber] = useState(1);
  const [scannerActive, setScannerActive] = useState(true);
  const [markedStatus, setMarkedStatus] = useState(null);
  const [tableData, setTableData] = useState([]);

  const {
    userID,
    marketPlace,
    setMarketPlace,
    linkedAccounts,
  } = useContext(AuthContext);

  const checkAllAccounts = useCallback(
    async searchKey => {
      console.log("searchKey", searchKey);
      const result = await fetchAWBData(searchKey, userID, marketPlace);
      console.log("Result from fetchAWBData", result);
      if (result) {
        setOrderId(result.order_number || result.orderItemId || result.order_id || result.orderId);
        setQuantity(result.quantity?.toString() || '1');
        setMarkedStatus(result.marked_status);
        setError(null);
        setModalType('awb');
        setModalVisible(true);
      } else {
        setError('Order not found in any account');
        setModalType('awb');
        setOrderId(null);
        setQuantity(null);
        setMarkedStatus(null);
        setModalVisible(true);
      }
    },
    [userID, marketPlace],
  );

  useEffect(() => {
    if (AWB) {
      checkAllAccounts(AWB);
    }
  }, [AWB, checkAllAccounts]);

  const openCameraForOCR = async () => {
    launchCamera({mediaType: 'photo'}, async result => {
      if (result?.assets?.[0]?.uri) {
        console.log(result.assets[0].uri);
        const {recognizedOrderId, error} = await recognizeText(
          result.assets[0].uri,
          marketPlace,
        );

        if (recognizedOrderId) {
          setOrderId(recognizedOrderId);
          setError('');
          await checkAllAccounts(recognizedOrderId);
        } else {
          setError(error || 'OCR failed, please enter manually');
        }
      }
    });
  };


  useEffect(() => {
    const loadSerialNumber = async () => {
      const storedSerialNumber = await AsyncStorage.getItem('serialNumber');
      if (storedSerialNumber) {
        setSerialNumber(parseInt(storedSerialNumber));
      } else {
        setSerialNumber(1);
      }

      const storedTableData = await loadTableDataFromStorage();
      setTableData(storedTableData);
    };

    loadSerialNumber();
  }, []);

  useEffect(() => {
    const saveSerialNumber = async () => {
      await AsyncStorage.setItem('serialNumber', serialNumber.toString());
    };

    saveSerialNumber();
  }, [serialNumber]);

  useEffect(() => {
    if (!marketPlace) {
      setModalType('marketPlace');
      setModalVisible(true);
    }
  }, [marketPlace]);

  useEffect(() => {
    console.log('Updated Linked Accounts:', linkedAccounts.length);
  }, [linkedAccounts]);

  return (
    <View style={styles.container}>
      {marketPlace ? (
        <>
          <Pressable
            style={({pressed}) => [
              styles.marketImageContainer,
              pressed && {opacity: 0.5},
            ]}
            onPress={handleMarketPlace}>
            <Image
              source={imagePicker()}
              style={styles.marketImage}
              resizeMode="contain"
            />
          </Pressable>
          {setModalVisible && (
            <Text style={styles.hintText}>Tap icon to change marketplace</Text>
          )}
          <ScanReturnTable
            tableData={tableData}
            marketPlace={marketPlace}
            scannerActive={scannerActive}
            setAWB={setAWB}
          />
        </>
      ) : null}

      <ScanReturnModal
        modalType={modalType}
        modalVisible={modalVisible}
        setModalVisible={value => {
          setModalVisible(value);
        }}
        data={{
          AWB,
          userID,
          error,
          orderId,
          quantity,
          markedStatus,
          serialNumber,
          markedStatus,
          marketPlace,
        }}
        actions={{
          setAWB,
          setOrderId,
          setQuantity,
          setSerialNumber,
          setModalVisible,
          setScannerActive,
          setTableData,
          setMarketPlace,
          openCameraForOCR,
          setError,
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  marketImage: {
    width: 55,
    height: 55,
  },
  hintText: {
    fontSize: 10,
    color: '#888',
    textAlign: 'center',
  },
  switchContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 10,
    width: '100%',
    paddingHorizontal: 15,
  },
  switchItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});
