import React from 'react'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context'
import { ScrollView, Text, View, StyleSheet, ImageBackground, useWindowDimensions, Pressable } from 'react-native'

const HomeScreen = ({ navigation }) => {
    const imageUrl = 'https://res.cloudinary.com/dfsq067fd/image/upload/v1755672283/Gemini_Generated_Image_wbi1jiwbi1jiwbi1_wpaglq.png'
    const { height } = useWindowDimensions()
    return (
        <SafeAreaProvider>
            <SafeAreaView style={styles.containeter}>
                <ScrollView>
                    <View>
                        {/* // eslint-disable-next-line react-native/no-inline-styles */}
                        <ImageBackground source={{ uri: imageUrl }} resizeMode='cover' style={[styles.backgroundImage, { height: height * 1 }]}>
                            <Text style={styles.tittle}>My Restuarant</Text>
                            <Text style={styles.description}>Breakfast | Lunch | Dinner</Text>
                            <Pressable style={styles.buttonContainer} onPress={() => navigation.navigate('MenuItemsScreen')}>
                                <Text style={styles.buttonText}>View Menu</Text>
                            </Pressable>
                        </ImageBackground>
                    </View>
                </ScrollView>
            </SafeAreaView>
        </SafeAreaProvider>
    )
}

const styles = StyleSheet.create({
    containeter: {
        flex: 1,
    },
    backgroundImage: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    tittle: {
        color: '#fa7807ff',
        fontSize: 30,
        fontWeight: 'bold',
        marginBottom: 10,
    },
    description: {
        fontSize: 20,
        fontWeight: 400,
        marginBottom: 10,
        color: '#f0b506ff'
    },
    buttonContainer: {
        backgroundColor: '#fa7807ff',
        paddingVertical: 12,
        paddingHorizontal: 30,
        borderRadius: 25
    },
    buttonText: {
        color: '#f6ebebff',
        fontSize: 18,
        fontWeight: 'bold',
    },
})

export default HomeScreen