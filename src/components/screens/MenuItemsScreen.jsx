import React from 'react'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context'
import { FlatList, Image, Text, View, StyleSheet, TouchableOpacity, ScrollView, Pressable } from 'react-native'

import { itemsData } from '../data/ItemsData'

const MenuItemsScreen = ({ navigation }) => {

    const onRenderItems = ({ item }) => {
        const { name, price, image } = item

        return (
            <SafeAreaProvider>
                <SafeAreaView>
                    <ScrollView>
                        <TouchableOpacity style={styles.itemCard} onPress={() => navigation.navigate('OrderScreen', { itemData: item })}>
                            <Image source={{ uri: image }} style={styles.itemImg} />
                            <View style={styles.textCont}>
                                <Text style={styles.textDesc}>{name}</Text>
                                <Text style={styles.textDesc}>Rs. {price}</Text>
                            </View>
                            <Pressable style={styles.buttonContainer} onPress={() => navigation.navigate('OrderScreen', { itemData: item })} >
                                <Text style={styles.buttonText}>Order This</Text>
                            </Pressable>
                        </TouchableOpacity>
                    </ScrollView>
                </SafeAreaView>
            </SafeAreaProvider>
        )
    }

    return (
        <View style={styles.container}>
            <FlatList data={itemsData} renderItem={onRenderItems} keyExtractor={(item) => item.id.toString()} />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#fa7807ff',
        alignItems: 'center'
    },
    itemCard: {
        backgroundColor: '#fff',
        padding: 10,
        margin: 20,
        borderRadius: 15
    },
    itemImg: {
        height: 250,
        width: 250
    },
    textCont: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center'
    },
    textDesc: {
        color: '#fa7807ff',
        margin: 10,
        fontWeight: '500'
    },
    buttonContainer: {
        backgroundColor: '#fa7807ff',
        padding: 10,
        borderRadius: 25
    },
    buttonText: {
        color: '#f6ebebff',
        fontSize: 18,
        fontWeight: 'bold',
        textAlign: 'center'
    },
})

export default MenuItemsScreen