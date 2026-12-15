import { ReactNode, useEffect, useState } from "react";
import { FlatList, ScrollView, StyleSheet, Text, View } from "react-native";
import TextBox from "./textbox";
import { AppText } from "./text";

type props = {
    data: Array<object>;
    keyExtractor: (a: any) => string;
    renderItem: (a: any) => ReactNode;
}

export default function RenderItems({data, keyExtractor, renderItem}: props) {

    const [searchbar, setSearchbar] = useState('');

    if (data.length === 0) {
        return <View>
            <Text>There's nothing to display.</Text>
        </View>
    }

    const type = 'box_id' in data ? 1 : 0;

    const search = searchbar.toLowerCase()

    const filteredData = data.filter((item: any) => {
        const name = item.item_name || item.box_name || '';
        return name.toLowerCase().includes(search);
    });

    const sortedData = filteredData.sort((a: any, b: any) => {
        if (type === 0) {
            return a.item_id - b.item_id
        } else if (type === 1) {
            return a.box_id - b.box_id
        } else {
            return 1;
        }
    })

    return <View style={styles.container}>
        <TextBox onChange={(text) => {setSearchbar(text)}} placeholder="Search" />
        <FlatList data={sortedData} keyExtractor={keyExtractor} renderItem={renderItem} />
    </View>
}

const styles = StyleSheet.create({
    container: {
        flex: 1
    },
})