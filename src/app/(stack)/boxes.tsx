import Button from "@/components/button";
import RenderItems from "@/components/render_items";
import { AppText } from "@/components/text";
import colors from "@/util/colors";
import { AuthContext } from "@/util/context";
import { getBoxesFromUser } from "@/util/database";
import { router } from "expo-router";
import { useContext, useEffect, useState } from "react";
import { ListRenderItemInfo, Pressable, Text, View, StyleSheet } from "react-native";

type Box = {
    box_id: string,
    box_name: string,
    user_id: number
}

export default function Boxes() {

    const context = useContext(AuthContext);

    const [data, setData] = useState<Box[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        if (!context || !context.user) {
            router.replace('/');
            return;
        }

        async function getData(id: number) {
            try {
                const result = await getBoxesFromUser(id);
                setData(result);
            } catch (error) {
                console.error("Error fetching boxes:", error);
            } finally {
                setLoading(false);
            }
        }

        getData(context.user.id);

    }, [context]);

    function render({item}: ListRenderItemInfo<Box>) {
        return <Pressable onPress={() => router.push({pathname: '/boxlist', params: {boxcode: item.box_id}})} style={styles.listItem}><AppText style={styles.listItemText}>{item.box_id}</AppText><AppText style={styles.listItemText}> {item.box_name}</AppText></Pressable>
    }

    if (!context || !context.user) {
        return null;
    }

    return (
        <View style={styles.container}>
            <AppText style={styles.title}>Your Boxes</AppText>
            <Button text={'Add a box'} onClick={() => router.push('/newbox')} color={colors.light2} />

            {loading ? (
                <Text>Loading boxes...</Text>
            ) : (
                <RenderItems data={data} keyExtractor={(data) => data.box_id} renderItem={render}/>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.primary,
        alignItems: 'center'
    },
    title: {
        fontSize: 28,

    },
    listItem: {
        height: 100,
        borderRadius: 25,
        backgroundColor: colors.accent2,
        margin: 10,
        alignItems: 'center',
        borderWidth: 5,
        borderColor: colors.dark1
    },
    listItemText: {
        color: colors.lightText,
        fontSize: 16,
        margin: 4
    }
})