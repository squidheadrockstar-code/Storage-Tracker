import RenderItems from "@/components/render_items";
import { AppText } from "@/components/text";
import colors from "@/util/colors";
import { AuthContext } from "@/util/context";
import { getAllUserItems } from "@/util/database";
import { router } from "expo-router";
import { useContext, useEffect, useState } from "react";
import { ListRenderItemInfo, Pressable, StyleSheet, Text, View } from "react-native";

type Item = {
    item_id: number,
    item_name: string,
    box_id: string,
    box_name: string
}

export default function AllItems() {

    const context = useContext(AuthContext);

    const [data, setData] = useState<Item[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        if (!context || !context.user) {
            router.replace('/');
            return;
        }

        async function getData(id: number) {
            try {
                const result = await getAllUserItems(id);
                setData(result);
            } catch (error) {
                console.error("Error fetching items:", error);
            } finally {
                setLoading(false);
            }
        }

        getData(context.user.id);

    }, [context]);

    function render({item}: ListRenderItemInfo<Item>) {
        return <Pressable onPress={() => router.push({pathname: '/boxlist', params: {boxcode: item.box_id}})} style={styles.listItem}>
            <AppText>{item.item_name}</AppText>
            <AppText>{item.box_name}</AppText>
        </Pressable>
    }

    if (!context || !context.user) {
        return null;
    }

    return (
        <View style={styles.container}>
            <AppText style={styles.title}>Your Items</AppText>

            {loading ? (
                <AppText>Loading items...</AppText>
            ) : (
                <RenderItems data={data} keyExtractor={(data) => data.item_id} renderItem={render}/>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.primary,
        alignItems: 'center',
    },
    listItem: {
        height: 50,
        borderRadius: 50,
        borderWidth: 5,
        borderColor: colors.dark1,
        backgroundColor: colors.accent1,
        margin: 10,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 3
    },
    title: {
        fontSize: 28
    }
})