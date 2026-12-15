import * as ImagePicker from 'expo-image-picker';
import { View, Text } from 'react-native';

const ORDS_UPLOAD_ENDPOINT =
  'https://oracleapex.com/ords/storage_tracker/storage/upload-url';

export async function pickAndUploadImage() {
  try {
    // 1. Pick image
    const pickerResult = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      quality: 0.8,
    });

    if (pickerResult.canceled) return null;

    const asset = pickerResult.assets[0];

    const fileName = `uploads/${Date.now()}-${asset.fileName || 'photo.jpg'}`;
    const mimeType = asset.mimeType || 'image/jpeg';

    // 2. Request OCI PAR URL
    console.log('Requesting upload URL from ORDS...');

    const parResponse = await fetch(ORDS_UPLOAD_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({ fileName }),
    });

    if (!parResponse.ok) {
      throw new Error(
        `ORDS Error ${parResponse.status}: ${await parResponse.text()}`
      );
    }

    const { uploadUrl } = await parResponse.json();

    if (!uploadUrl) {
      throw new Error('ORDS did not return an uploadUrl');
    }

    console.log('PAR URL received successfully');

    // 3. Read local image
    const fileResponse = await fetch(asset.uri);
    const blob = await fileResponse.blob();

    console.log('Image loaded. Size:', blob.size);

    // 4. Upload directly to OCI
    console.log('Uploading image to OCI...');

    const ociResponse = await fetch(uploadUrl, {
      method: 'PUT',
      headers: {
        'Content-Type': mimeType,
      },
      body: blob,
    });

    if (!ociResponse.ok) {
      throw new Error(
        `OCI Error ${ociResponse.status}: ${await ociResponse.text()}`
      );
    }

    console.log('OCI upload successful:', fileName);

    return fileName;

  } catch (error) {
    console.error('IMAGE UPLOAD FAILED:', error);
    throw error;
  }
}

export default function required() {
  return <View>
    <Text>Why do I need this?</Text>
  </View>
}