import {useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  Pressable,
  TextInput,
} from 'react-native';
import ItemComponent from './ItemComponent';
import {Picker} from '@react-native-picker/picker';
import {handleApproveSelected} from '../utils/handleApproveSelected';

const items = [
  {name: 'ajio', image: require('../assets/ajio.png')},
  {name: 'amazon', image: require('../assets/amazon.png')},
  {name: 'flipkart', image: require('../assets/flipkart.png')},
  {name: 'meesho', image: require('../assets/meesho.png')},
  {name: 'myntra', image: require('../assets/myntra.png')},
  {name: 'snapdeal', image: require('../assets/snapdeal.png')},
];

export default function ScanReturnModal({
  modalType,
  modalVisible,
  setModalVisible,
  data,
  actions,
}) {
  const closeModal = () => setModalVisible(false);
  const [condition, setCondition] = useState('1');
  const [isLoading, setIsLoading] = useState(false);

  const handleIncrement = () => {
    const current = parseInt(data.quantity || 1, 10);
    actions.setQuantity((current + 1).toString());
  };
  
  const handleDecrement = () => {
    const current = parseInt(data.quantity || 1, 10);
    if (current > 1) {
      actions.setQuantity((current - 1).toString());
    }
  };

  const handleButtonPress = async () => {
    if (data.orderId && data.markedStatus !== 'already_marked') {
      setIsLoading(true);
      const result = await handleApproveSelected({
        userId: data.userID,
        orderId: data.orderId,
        quantity: data.quantity,
        condition: condition,
        marketPlace: data.marketPlace,
      }); 
      console.log("Result from handleApproveSelected in ScanReturnModal",result);  
      if(result){
      actions.setTableData(prevData => [
        ...prevData,
        {
          id: data.serialNumber,
          orderId: data.orderId,
          marketPlace: data.marketPlace,
          quantity: data.quantity,
        },
      ]);
      actions.setSerialNumber(prev => prev + 1);
      actions.setModalVisible(false);
      actions.setScannerActive(true);

      actions.setOrderId(null);
      actions.setQuantity('');
      setCondition('1');
      } else if(!result){
        actions.setError("Order ID not found");
        console.log("Order ID not found");
      }
      setIsLoading(false); // hide loader — optional (in case modal doesn't close)
    setModalVisible(false);
    } else if(data.orderId === null) {
      actions.openCameraForOCR();
    
    }else if(data.markedStatus === 'already_marked') {
      setModalVisible(false);
    } 
  };

  useEffect(() => {
    console.log('Marketplace selected:', data.marketPlace);
  }, [data.marketPlace]);

  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={modalVisible}
      onRequestClose={closeModal}>
      {isLoading && (
  <View style={styles.loaderOverlay}>
    <Text style={styles.loaderText}>Processing...</Text>
  </View>
)}
      <View style={styles.modalContainer}>
        <View style={styles.modalContent}>
          <Pressable style={styles.closeButton} onPress={closeModal}>
            <Text style={styles.closeButtonText}>✕</Text>
          </Pressable>
          {modalType === 'awb' && (
            <>
              <Text style={styles.modalTitle}>AWB Details</Text>
              <Text style={styles.modalText}>AWB: {data.AWB}</Text>

              {data.error ? (
                <>
                  <Text style={styles.errorText}>{data.error}</Text>
                </>
              ) : null}

              <Text style={styles.modalText}>Order ID:</Text>
              <TextInput
                style={styles.input}
                value={data.orderId}
                onChangeText={text => {
                  if (data.marketPlace === 'amazon') {
                    let cleaned = text.replace(/\D/g, '');
                    if (cleaned.length > 17) return;
                    let formatted = cleaned;
                    if (cleaned.length > 3 && cleaned.length <= 10) {
                      formatted = `${cleaned.slice(0, 3)}-${cleaned.slice(3)}`;
                    } else if (cleaned.length > 10) {
                      formatted = `${cleaned.slice(0, 3)}-${cleaned.slice(3, 10)}-${cleaned.slice(10)}`;
                    }
                    actions.setOrderId(formatted);
                  } else {
                    actions.setOrderId(text);
                  }
                }}
                placeholder={data.orderId || 'Enter Order ID manually'}
                placeholderTextColor="gray"
                keyboardType= {data.marketPlace === 'ajio' ? 'default' : 'numeric'}
              />

              <Text style={styles.modalText}>Quantity:</Text>
              <View style={styles.input}>
                <Pressable style={styles.quantityButton} onPress={handleDecrement}>
                <Text style={styles.buttonText}>-</Text>
                </Pressable>
                <Text style={styles.quantityText}>
                {data.quantity ? data.quantity.toString() : '1'}
                </Text>
                <Pressable style={styles.quantityButton} onPress={handleIncrement}>
                  <Text style={styles.buttonText}>+</Text>
                </Pressable>
              </View>

              <Text style={styles.modalText}>Product condition:</Text>
              <View style={styles.pickerContainer}>
                <Picker
                  selectedValue={condition || '1'}
                  onValueChange={itemValue => setCondition(itemValue)}
                  style={styles.picker}
                  dropdownIconColor="black"
                >
                  <Picker.Item label="Sellable" value="1" />
                  <Picker.Item label="Damaged" value="2" />
                  <Picker.Item label="Wrong return" value="3" />
                  <Picker.Item label="Cancelled" value="4" />
                </Picker>
              </View>
              
              {data.markedStatus === 'already_marked' ||
              data.markedStatus === 'Already_Approved' ? (
                <Text style={styles.markedModalText}>
                  {' '}
                  Order already marked as returned
                </Text>
              ) : null}
              {data.orderId ? null : (
                <Text style={styles.boldModalText}>Or Scan Order Id (OCR)</Text>
              )}

              <Pressable style={styles.button} onPress={handleButtonPress}>
                <Text style={styles.buttonText}>
                  {data.markedStatus === 'already_marked'  ? 'Close' :
                  (data.orderId ? 'Mark as returned' : 'Open Camera')}
                </Text>
              </Pressable>
            </>
          )}
          {modalType === 'marketPlace' && (
            <>
              <Text style={styles.modalTitle}>Select a Marketplace</Text>
              <View style={styles.row1}>
                {items.slice(0, 3).map((item, index) => (
                  <ItemComponent
                    key={index}
                    name={item.name}
                    image={item.image}
                    setMarketPlace={actions.setMarketPlace}
                    setModalVisible={actions.setModalVisible}
                    setAWB={actions.setAWB}
                  />
                ))}
              </View>
              <View style={styles.row2}>
                {items.slice(3).map((item, index) => (
                  <ItemComponent
                    key={index}
                    name={item.name}
                    image={item.image}
                    setMarketPlace={actions.setMarketPlace}
                    setModalVisible={actions.setModalVisible}
                    setAWB={actions.setAWB}
                  />
                ))}
              </View>
            </>
          )}
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  loaderOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 25,
    zIndex: 999,
  },
  loaderText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
    backgroundColor: '#000',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 10,
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    width: '84%',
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
  },
  boldModalText: {
    fontWeight: 700,
    fontSize: 15,
    marginBottom: 10,
  },
  errorText: {
    color: '#ff404d',
    marginVertical: 10,
    fontSize: 15,
    alignSelf: 'center',
  },
  input: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    padding: 6,
    fontSize: 16,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 25,
    marginBottom: 20,
  },
  quantityButton: {
    backgroundColor: '#e7e7e7',
    borderRadius: 25,
    width: 35,
    height: 35,
    justifyContent: 'center',
    alignItems: 'center',
  },
  markedModalText: {
    fontSize: 11,
    marginBottom: 10,
    color: '#00bfa5',
  },
  button: {
    marginTop: 10,
    paddingVertical: 10,
    paddingHorizontal: 10,
    backgroundColor: '#1a73e8',
    borderRadius: 5,
  },
  buttonText: {
    color: 'white',
    fontSize: 15,
  },
  row1: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginVertical: 10,
  },
  row2: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginVertical: 10,
  },
  closeButton: {
    position: 'absolute',
    top: 5,
    right: 10,
    padding: 5,
    zIndex: 1,
  },
  closeButtonText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#666',
  },
  pickerContainer: {
    width: '100%',
    borderRadius: 25,
    borderWidth: 1,
    borderColor: '#ccc',
    marginBottom: 12,
    backgroundColor: '#fff',
    overflow: 'hidden',
  },
  picker: {
    color: '#000',
  },
});
