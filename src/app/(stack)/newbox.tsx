import Button from "@/components/button";
import { AppText } from "@/components/text";
import TextBox from "@/components/textbox";
import colors from "@/util/colors";
import { AuthContext } from "@/util/context";
import { boxExists, newBox } from "@/util/database";
import { router } from "expo-router";
import { useContext, useState } from "react";
import { Text, View, StyleSheet } from "react-native";

export default function newItem() {

    const context = useContext(AuthContext)

    const [name, setName] = useState('')

    if (!context || !context.user) {
        router.push('/');
        return <View><Text>Heck no</Text></View>;
    }

    const userID = context.user.id

    async function getUniqueBoxCode() {

        const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'

        let sentinel = false
        let code = ''
        do {
            code = ''
            for (let i = 0; i < 10; i++) {
                code += letters[Math.round(Math.random() * (letters.length-1))]
            }
            sentinel = await boxExists(code)
        } while (sentinel == true)

        return code;
    }

    async function createBox() {
        const boxCode = await getUniqueBoxCode()
        const success = await newBox(boxCode, name, userID)
        console.log(success)
        router.push('/boxes')
    }

    return <View style={styles.container}>
        <AppText style={styles.title}>New Box</AppText>
        <TextBox onChange={setName} />
        <Button text={'Register Box'} onClick={createBox} color={colors.light2} />
    </View>
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.primary,
        alignItems: 'center',
    },
    title: {
        fontSize: 24
    }
})