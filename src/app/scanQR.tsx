import Button from "@/components/button";
import { AppText } from "@/components/text";
import TextBox from "@/components/textbox";
import colors from "@/util/colors";
import { router } from "expo-router";
import { useState } from "react";
import { View, StyleSheet, Alert } from "react-native";

export default function scanQR() {

    const [enteredCode, setEnteredCode] = useState('')

    // expo camera is installed, make it do something instead of there just being a button
    function openCamera() {
        Alert.alert('The camera does not work right now. Please try again later.')
    }
    
    return <View style={styles.container}>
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