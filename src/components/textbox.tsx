import colors from "@/util/colors";
import { useState } from "react"
import { StyleSheet, TextInput, View } from "react-native"

type props = {
    onChange: (text: string) => void,
    isValid?: (text: string) => boolean,
    placeholder?: string,
}

export default function TextBox({onChange, isValid, placeholder}: props) {

    const [valid, setValid] = useState(true);
    const [input, setText] = useState('');

    function newText(text: string) {
        setText(text);
        onChange(text);
        if (isValid) {// if isValid is a function that exists, then run it
            setValid(isValid(text));
        }
    }

    return <View style={styles.container}>
        <TextInput placeholder={placeholder} onChangeText={(text) => newText(text)} style={valid ? styles.noError : styles.error} value={input}/>
    </View>
}

const styles = StyleSheet.create({
    container: {
        borderWidth: 5,
        borderColor: '#000000',
        width: 300,
        minHeight: 50,
        backgroundColor: colors.dark2,
        justifyContent: 'center'
    },
    error: {
        backgroundColor: '#ff3333',
        flex: 1
    },
    noError: {
        flex: 1
    }
})