import Button from "@/components/button";
import QrScanner from "@/components/camera";
import { AppText } from "@/components/text";
import TextBox from "@/components/textbox";
import colors from "@/util/colors";
import { router } from "expo-router";
import { useState } from "react";
import { View, StyleSheet, Modal } from "react-native";

export default function scanQR() {

    const [enteredCode, setEnteredCode] = useState('')

    // CAMERA

    const [modalIsVisible, setModalVisibility] = useState(false); // also the modal
    const [scannedData, setScannedData] = useState<string | null>(null)

    function openCamera() {
        setModalVisibility(true)
    }

    function confirm(data: string) {
        setModalVisibility(false);
        router.push({pathname: '/boxlist', params: {boxcode: data.toUpperCase()}});
    }

    //return value
    return <View style={styles.container}>
        <Modal visible={modalIsVisible}>
            <Button text="Close the Camera" onClick={() => setModalVisibility(false)} />
            <QrScanner confirm={confirm} />
        </Modal>
        <AppText style={styles.titleText}>Scan a QR Code</AppText>
        <Button onClick={() => openCamera()} text={'Open Camera'} color={colors.light2} />
        <AppText style={styles.titleText}>Or Enter a Code</AppText>
        <TextBox onChange={setEnteredCode} placeholder="ex. XXXXXXXXXX" isValid={(text) => text.length === 10} />
        <Button onClick={() => router.push({pathname: '/boxlist', params: {boxcode: enteredCode.toUpperCase()}})} text={'Submit Code'} color={colors.light2} />
    </View>
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: colors.primary,
        flex: 1,
        alignItems: 'center'
    },
    titleText: {
        fontSize: 24
    }
})