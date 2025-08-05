import {
  useCameraDevice,
  Camera,
  useCodeScanner,
} from 'react-native-vision-camera';
import {View, StyleSheet} from 'react-native';
import RNRestart from 'react-native-restart';
import {useEffect, useState} from 'react';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';


export default function SRCameraComp({scannerActive, setAWB}) {
  const {marketPlace} = useContext(AuthContext);
  const device = useCameraDevice('back');
  const [cameraError, setCameraError] = useState(null);
  const codeScanner = useCodeScanner({
    codeTypes: [
      'code-128', marketPlace === 'meesho' ? 'data-matrix' : 'code-39'
    ],
    onCodeScanned: codes => {
      if (codes.length > 0) {
        setAWB(codes[0].value);
      }
    },
  });

  // useEffect(() => {
  //   if (cameraError) {
  //     console.warn('Caught camera error:', cameraError);
  //     if (
  //       cameraError?.code === 'system/camera-is-restricted' ||
  //       cameraError?.message?.includes('restricted')
  //     ) {
  //       console.log('Camera is restricted. Restarting...');
  //       setTimeout(() => {
  //         RNRestart.Restart();
  //       }, 500);
  //     }
  //   }
  // }, [cameraError]);

  return (
    <View style={styles.cameraContainer}>
      {device ? (
        <Camera
          style={styles.camera}
          device={device}
          isActive={scannerActive}
          codeScanner={codeScanner}
          onError={error => {
            console.log('Camera error:', error);
            setCameraError(error);
          }}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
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
});
