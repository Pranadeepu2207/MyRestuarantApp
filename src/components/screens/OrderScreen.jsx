import React from 'react'
import { useState } from 'react'
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'

const Order = ({ route, navigation }) => {
    const { itemData } = route.params
    const [username, setUsername] = useState('')
    const [confirmUsername, setConfirmUsername] = useState('')
    const [confirm, setConfirm] = useState('')

    const onConfirmOrder = () => {
        if (username === "") {
            Alert.alert("Please enter your name")
            return
        }
        setConfirm(true)
        setConfirmUsername(username)
        setUsername('')
    }

    return (
        <View style={styles.container}>
            <View style={styles.formCont}>
                <TextInput style={styles.textInputCont} placeholder='Enter Your Name' value={username} onChangeText={setUsername} />
                <Text style={styles.textTittle}>Selected Item : <Text style={styles.textDesc}>{itemData.name}</Text></Text>
                <Text style={styles.textTittle}>Item Price : <Text style={styles.textDesc}>Rs.{itemData.price}</Text></Text>
                <TouchableOpacity style={styles.buttonContainer} onPress={onConfirmOrder}>
                    <Text style={styles.buttonText}>Confirm Order</Text>
                </TouchableOpacity>
                {confirm &&
                    <View>
                        <Text style={styles.confirmMessage}>Thank you, {confirmUsername}! Your order for {itemData.name} is confirmed.</Text>
                    </View>
                }
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fa7807ff',
        justifyContent: 'center',
        alignItems: 'center'
    },
    textInputCont: {
        borderStyle: 'solid',
        borderCurve: 'continuous',
        padding: 10,
        height: 40,
        width: 200,
        borderColor: '#ddd',
        borderWidth: 1,
        borderRadius: 5,
        marginBottom: 15,
        paddingHorizontal: 10,
    },
    formCont: {
        backgroundColor: '#fff',
        padding: 30,
        borderRadius: 15,
        height: 250,
        alignItems: 'center'
    },
    buttonContainer: {
        backgroundColor: '#fa7807ff',
        padding: 10,
        borderRadius: 15,
        width: 150,
        marginTop: 15
    },
    buttonText: {
        color: '#f6ebebff',
        fontSize: 15,
        fontWeight: 'bold',
        textAlign: 'center',
    },
    textTittle: {
        fontWeight: 'bold',
        fontSize: 15
    },
    textDesc: {
        color: '#fa7807ff',
        fontWeight: '500'
    },
    confirmMessage: {
        marginTop: 20,
        padding: 10,
        color: '#b2f2bb',
    },
})

export default Order