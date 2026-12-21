import Button from "@/components/button";
import { getItemsFromBox, boxExists, deleteItem, getBoxName } from "@/util/database";
import { router, useLocalSearchParams } from "expo-router";
import { useContext, useEffect, useState } from "react";
import { View, Modal, StyleSheet, Pressable } from "react-native";
import RenderItems from "@/components/render_items";
import QRCode from 'react-native-qrcode-svg';
import { AuthContext } from "@/util/context";
import { Ionicons } from '@expo/vector-icons';
import colors from "@/util/colors";
import { AppText } from "@/components/text";
import { printBox } from "@/components/print";

type item = {
    item_name: string,
    box_id: string,
    item_id: number
}

export default function boxlist() {

    const { boxcode } = useLocalSearchParams<{ boxcode: string }>()

    let boxname = ''

    if (!boxname) {
        getName(boxcode).then((name) => {
            boxname = name
        })
    }

    async function getName(id: string) {
        const returnval = await getBoxName(id)
        return returnval
    }

    const [QRModalVisible, setQRModalVisible] = useState(false)
    const [loading, setLoading] = useState(false)
    const [items, setItems] = useState<Array<item>>([])
    const [BoxExists, setBoxExists] = useState(true)

    const context = useContext(AuthContext)

    //find the box and get its contents
    async function boxFinder() {
        try {
            setLoading(true);
            const exists = await boxExists(boxcode);
            setBoxExists(exists)
            const result = await getItemsFromBox(boxcode);
            setItems(result);
        } catch (error) {
            console.error("Error finding box:", error);
        } finally {
            setLoading(false)
        }
    }

    // actually run the boxFinder function
    useEffect(() => {
        if (boxcode) {
            boxFinder()
        }
    }, [boxcode])

    // delete an item function
    async function deleteAnItem(id: number) {
        const success = await deleteItem(id);
    
        if (success) {
            setItems(previous =>
                previous.filter(item => item.item_id !== id)
            );
        }
    
        return success;
    }

    function loggedInList(name: string, id: number) {
        return <View style={styles.loggedInListItem}>
            <AppText>{name}</AppText>
            <Pressable onPress={() => deleteAnItem(id)}><Ionicons name="trash" size={30} /></Pressable>
        </View>
    }

    function notLoggedInList(name: string) {
        return <View style={styles.listItem}>
            <AppText>{name}</AppText>
        </View>
    }

    if (loading) {
        return <View style={styles.container}><AppText>Please wait while we find your box...</AppText></View>
    }

    if (!BoxExists) {
        return <View style={styles.container}><AppText>We're not seeing a box with the code {boxcode}. Make sure you typed it in correctly and that it has 10 characters</AppText></View>
    }

    return <View style={styles.container}>
        <Modal visible={QRModalVisible} animationType="slide">
            <View style={styles.modal}>
                <View style={{height: 150}}>
                    <Button text={'Hide QR code'} onClick={() => setQRModalVisible(false)} />
                </View>
                <AppText style={styles.modalText}>Box Code: {boxcode}</AppText>
                <QRCode value={boxcode} size={350} color={colors.lightText} backgroundColor={colors.accent1} />
                {context?.user ? <Button text={'Print QR code'} onClick={() => printBox({name: boxname, code: boxcode})} /> : null}
            </View>
        </Modal>
        <View style={{height: 200}}>
            <Button text={'Show QR code'} onClick={() => setQRModalVisible(true)} color={colors.light2} />
        </View>
        {context?.user ? <View style={{flex: 1}}><View style={{height: 150, marginBottom: 10}}><Button text={'Add an item'} onClick={() => {router.push({pathname: '/(stack)/newitem', params: {boxcode}})}} color={colors.light2} /></View>
        <RenderItems data={items} keyExtractor={(item) => item.item_id.toString()} renderItem={({item}) => loggedInList(item.item_name, item.item_id)}/></View> 
        :
        <View><RenderItems data={items} keyExtractor={(item) => item.item_id.toString()} renderItem={({item}) => notLoggedInList(item.item_name)}/></View> }
    </View>
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        backgroundColor: colors.primary,
    },
    modal: {
        alignItems: 'center',
        backgroundColor: colors.accent1,
        flex: 1
    },
    listItem: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: colors.light1,
        borderRadius: 20,
        margin: 5,
        padding: 5,
        borderColor: '#000000',
        borderWidth: 2
    },
    loggedInListItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: colors.light1,
        borderRadius: 20,
        margin: 5,
        padding: 5,
        borderColor: '#000000',
        borderWidth: 2
    },
    modalText: {
        color: colors.lightText,
        fontSize: 18
    }
})