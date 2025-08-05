import {View, Text, StyleSheet, Pressable, Image} from 'react-native';

export default function SFK({raiseTicket}){
    return (
            <View style={styles.container}>
                <Image source={require('../../assets/meeshoS.png')} style={styles.image} />
                <Pressable style={styles.button} onPress={() => raiseTicket("wrong")}>
                    <Text style={styles.text}>Raise ticket for Wrong Return</Text>
                </Pressable>
                <Pressable style={styles.button} onPress={() => raiseTicket("damaged")}>
                    <Text style={styles.text}>Raise ticket for Damaged Item</Text>
                </Pressable>        
            </View>
        )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        
    },
    image: {
        alignSelf: 'center',
        width: 300,
        height: 300,
    },
    text:{
        color: 'white'
    },
    button: {
        width: '70%',
        padding: 10,
        marginVertical: 10,
        borderRadius: 5,
        backgroundColor: '#E22469',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
    },
})