import {
    useCameraDevice,
    Camera,
    useCodeScanner,
  } from 'react-native-vision-camera';
  import {View, StyleSheet, Text, Modal, Pressable, TextInput, Image} from 'react-native';
  import {useEffect, useState, useRef} from 'react';
  import {Picker} from '@react-native-picker/picker';
import { launchCamera } from 'react-native-image-picker';
  

  
  export default function Ticket() {
    const [scannerActive, setScannerActive] = useState(true);
    const [modalVisible, setModalVisible] = useState(false);
    const [condition, setCondition] = useState('1');
    const [packetId, setPacketId] = useState('');
    const [modalPage, setModalPage] = useState(1);
    const [capturedbarcodeImage, setCapturedbarcodeImage] = useState(null);
    const [capturedProductImage, setCapturedProductImage] = useState(null);
    const [reverseAWBImage, setReverseAWBImage] = useState(null);
    const [unpackingVideo, setUnpackingVideo] = useState(null);
    const cameraRef = useRef(null);
    const closeModal = () => {
        setModalVisible(false);
        setScannerActive(true);
    }
    const [AWB, setAWB] = useState(null);
    const device = useCameraDevice('back');
    const [cameraError, setCameraError] = useState(null);
    const data = {
        "31930376984147100" : "SubOD01",
        "31930376984147101" : "SubOD02",
    }
    const codeScanner = useCodeScanner({
      codeTypes: [
        'code-128','data-matrix'
      ],
      onCodeScanned: codes => {
        if (codes.length > 0) {
          setScannerActive(false);
          setAWB(codes[0].value);
          console.log(data[codes[0].value]);
          setModalVisible(true);
        }
      },
    });

    const handleButtonPress = () => {
        setModalPage(prev => prev + 1);
    }

    const OpenCamera = (type) => {
        setScannerActive(false);
        launchCamera({mediaType: 'photo'}, result => {
          if (result?.assets?.[0]?.uri) {
            const uri = result.assets[0].uri;
            console.log('Captured image URI:', uri);
            type(uri);
          }
        });
      };
      const OpenVideo = (type) => {
        setScannerActive(false);
        launchCamera({mediaType: 'video'}, result => {
          if (result?.assets?.[0]?.uri) {
            const uri = result.assets[0].uri;
            console.log('Captured video URI:', uri);
            type(uri);
          }
        });
      };
  

  
    return (
      <View style={styles.container}>
      <View style={styles.cameraContainer}>
        {device ? (
          <Camera
            ref={cameraRef}
            style={styles.camera}
            device={device}
            isActive={scannerActive}
            codeScanner={codeScanner}
            video={true}
            audio={false} 
            onError={error => {
              console.log('Camera error:', error);
              setCameraError(error);
            }}
          />
        ) : null}
        
      </View>
      <Text style={styles.comment}>Scan an AWB number to begin</Text>
      <Modal
  animationType="slide"
  transparent={true}
  visible={modalVisible}
  onRequestClose={closeModal}>
  <View style={styles.modalContainer}>
    <View style={styles.modalContent}>
      <Pressable style={styles.closeButton} onPress={closeModal}>
        <Text style={styles.closeButtonText}>✕</Text>
      </Pressable>

      {modalPage === 1 && (
        <>
          <Text style={styles.modalTitle}>AWB Details</Text>
          <Text style={styles.modalText}>AWB: {AWB}</Text>
          <Text style={styles.modalText}>SubOD: {data[AWB]}</Text>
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
          <Text style={styles.modalText}>Packet ID:</Text>
          <TextInput
            style={styles.input}
            value={packetId}
            onChangeText={text => {
              setPacketId(text);
            }}
            placeholder="Enter Packet ID manually"
            placeholderTextColor="gray"
            keyboardType="numeric"
          />
          <Pressable style={styles.button} onPress={handleButtonPress}>
            <Text style={styles.buttonText}>Next</Text>
          </Pressable>
        </>
      )}    
      {modalPage === 2 && (
        <>
          <Text style={styles.modalTitle}>Step 2: Barcode Image</Text>
          <Text style={styles.modalText}>Packet ID: {packetId}</Text>
          {/* Add more confirmation fields here if needed */}
          {capturedbarcodeImage ? (
            <>
            <Image source={{uri: capturedbarcodeImage}} style={styles.image} />
            <Pressable style={styles.button} onPress={handleButtonPress}>
              <Text style={styles.buttonText}>Next</Text>
            </Pressable>
            </>
          ) : (
            <Pressable style={styles.button} onPress={() => OpenCamera(setCapturedbarcodeImage)}>
              <Text style={styles.buttonText}>Capture Image</Text>
            </Pressable>
          )}
        </>
      )}
      {modalPage === 3 && (
        <>
          <Text style={styles.modalTitle}>Step 3: Image of product</Text>
          {capturedProductImage ? (
            <>
            <Image source={{uri: capturedProductImage}} style={styles.image} />
            <Pressable style={styles.button} onPress={handleButtonPress}>
              <Text style={styles.buttonText}>Next</Text>
            </Pressable>
            </>
          ) : (
            <Pressable style={styles.button} onPress={() => OpenCamera(setCapturedProductImage)}>
              <Text style={styles.buttonText}>Capture Image</Text>
            </Pressable>
          )}
        </>
      )}
      {modalPage === 4 && (
        <>
          <Text style={styles.modalTitle}>Step 4: Reverse AWB</Text>
          {reverseAWBImage ? (
            <>
            <Image source={{uri: reverseAWBImage}} style={styles.image} />
            <Pressable style={styles.button} onPress={handleButtonPress}>
              <Text style={styles.buttonText}>Next</Text>
            </Pressable>
            </> 
          ) : (
            <Pressable style={styles.button} onPress={() => OpenCamera(setReverseAWBImage)}>
              <Text style={styles.buttonText}>Capture Image</Text>
            </Pressable>
          )}
        </>
      )}
      {modalPage === 5 && (
        <>
          <Text style={styles.modalTitle}>Step 5: Unpacking Video</Text>
          {unpackingVideo ? (
            <>
            <Image source={{uri: unpackingVideo}} style={styles.image} />
            <Pressable style={styles.button} onPress={handleButtonPress}>
              <Text style={styles.buttonText}>Next</Text>
            </Pressable>
            </> 
          ) : (
            <Pressable style={styles.button} onPress={() => OpenVideo(setUnpackingVideo)}>
              <Text style={styles.buttonText}>Capture Image</Text>
            </Pressable>
          )}
        </>
      )}
    </View>
  </View>
</Modal>

      </View>
    );
  }
  
  const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
    },
    cameraContainer: {
        width: '90%',
        height: '25%',
        borderRadius: 25,
        margin: 10,
        overflow: 'hidden',
    },
    camera: {
        width: '100%',
        height: '100%',
    },
    comment: {
        fontSize: 10,
        color: '#888',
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
      image: {
        width: '50%',
        height: '50%',
      },
  });
  