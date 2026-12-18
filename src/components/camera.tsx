import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { CameraView, useCameraPermissions, type BarcodeScanningResult } from 'expo-camera';
import Button from '@/components/button';

type props = {
  confirm: (a: any) => void
}

export default function QrScanner({confirm}: props) {
  const [permission, requestPermission] = useCameraPermissions();
  const [scannedData, setScannedData] = useState<string | null>(null);

  if (!permission) return <View />;

  if (!permission.granted) {
    return (
      <View style={styles.center}>
        <Text>Camera access is needed to scan QR codes.</Text>
        <Button text="Grant permission" onClick={requestPermission} />
      </View>
    );
  }

  const handleBarcodeScanned = ({ data }: BarcodeScanningResult) => {
    if (scannedData) return;
    setScannedData(data);
  };

  return (
    <View style={styles.container}>
      <CameraView
        style={StyleSheet.absoluteFill}
        facing="back"
        barcodeScannerSettings={{ barcodeTypes: ['qr'] }}
        onBarcodeScanned={scannedData ? undefined : handleBarcodeScanned}
      />
      {scannedData && (
        <View style={styles.overlay}>
          <Text style={styles.result}>{scannedData}</Text>
          <View style={styles.horiz}>
            <Button text="Scan again" onClick={() => setScannedData(null)} />
            <Button text="Confirm code" onClick={() => confirm(scannedData)} />
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  overlay: {
    position: 'absolute',
    bottom: 40,
    left: 20,
    right: 20,
    padding: 16,
    backgroundColor: 'white',
    borderRadius: 12,
    gap: 8,
    borderColor: 'black',
    borderWidth: 5
  },
  result: { 
    fontWeight: '600',
    textAlign: 'center'
  },
  horiz: {
    flexDirection: 'row'
  }
});