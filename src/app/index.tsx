import Button from "@/components/button";
import { AppText, BoldText } from "@/components/text";
import colors from "@/util/colors";
import { router } from "expo-router";
import { View, Text, StyleSheet } from "react-native";

function index() {

    return (
        <View style={styles.container}>
            <View style={styles.graybuttons}>
                <Button text={'Sign Up'} onClick={() => router.push('/signup')} color={colors.dark2} text_Color={colors.lightText}/>
                <BoldText style={styles.or}>OR</BoldText>
                <Button text={'Log In'} onClick={() => router.push('/login')} color={colors.dark2} text_Color={colors.lightText} />
            </View>
            <Button text={'Scan a QR code'} onClick={() => router.push('/scanQR')} color={colors.light2} />
        </View>
    )
}

export default index;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        backgroundColor: colors.primary
    },
    graybuttons: {
        alignItems: 'center',
        borderWidth: 5,
        borderColor: '#000000',
        width: '75%',
        marginVertical: 20,
        backgroundColor: colors.accent1,
        borderRadius: 10
    },
    or: {
        color: colors.lightText
    }
})