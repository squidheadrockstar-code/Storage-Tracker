import Button from "@/components/button";
import { AppText } from "@/components/text";
import TextBox from "@/components/textbox";
import colors from "@/util/colors";
import { newItem } from "@/util/database";
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";

export default function newitem() {

    const { boxcode } = useLocalSearchParams<{ boxcode: string }>()

    const [name, setName] = useState('');

    async function submit() {
        const success = await newItem(boxcode, name)
        console.log(success)
        router.back()
    }

    return <View style={styles.container}>
        <AppText style={styles.title}>New Item in box {boxcode}</AppText>
        <AppText>What is it?</AppText>
        <TextBox onChange={setName} />
        <Button text="Add Item" onClick={submit} color={colors.light2} />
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