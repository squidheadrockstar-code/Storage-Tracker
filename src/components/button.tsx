import { Pressable, StyleSheet, Text, View } from "react-native";
import { AppText } from "./text";

type props = {
    onClick: () => void
    text: string,
    color?: string,
    text_Color?: string,
}

export default function Button({onClick, text, color, text_Color}: props) {

    let buttonColor;
    let textColor;

    if (color) {
        buttonColor = color
    } else {
        buttonColor = '#ffffff'
    }

    if (text_Color) {
        textColor = text_Color
    } else {
        textColor = '#000000'
    }

    return (
        <View style={styles.container}>
            <Pressable onPress={onClick} style={{...styles.pressable, backgroundColor: buttonColor}}>
                <View style={styles.innerView}>
                    <AppText style={{...styles.text, color: textColor}}>{text}</AppText>
                </View>
            </Pressable>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        justifyContent: 'center',
        margin: 5,
        height: 125,
    },
    pressable: {
        flex: 1, 
        width: 200,
        borderColor: '#000000',
        borderRadius: 30,
        borderWidth: 5,
    },
    innerView: {
        flex: 1, 
        alignItems: 'center', 
        justifyContent: 'center',
    },
    text: {
        fontSize: 20,
        fontWeight: 'bold',
    }
})