import Button from "@/components/button";
import { AppText } from "@/components/text";
import colors from "@/util/colors";
import { AuthContext } from "@/util/context";
import { router } from "expo-router";
import { useContext } from "react";
import { StyleSheet, Text, View } from "react-native";

export default function Home() {

    const context = useContext(AuthContext)

    function logout() {
        context?.logout()
        router.replace('/')
    }

    if (!context || !context.user) {
        return <View>
            <Text>How did you get here?</Text>
            <Button onClick={logout} text={'Go back to the start page'} />
        </View>
    }

    return <View style={styles.container}>
        <AppText style={styles.title}>Welcome, {context.user.name.toUpperCase()}!</AppText>
        <Button onClick={() => router.push('/boxes')} text={'View your boxes'} color={colors.light2} />
        <Button onClick={() => router.push('/allitems')} text={'Find an item'} color={colors.light2} />
        <Button onClick={logout} text={'Log Out'} color={colors.accent1} />
    </View>
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.primary,
        alignItems: 'center'
    },
    title: {
        fontSize: 24
    }
})