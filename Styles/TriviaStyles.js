import { StyleSheet } from "react-native";

const TriviaStyles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#ffffff', 
    },
    backgroundcontainer: {
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(18, 38, 58, 0.85)', 
        borderWidth: 1,
        borderColor: '#E0E0E0',
        borderRadius: 10,
        padding: 20,
        alignSelf: 'center',
        width: 350,
        maxWidth: 550,
        marginTop: '50%' ,
    },
    disabledButton: {
        backgroundColor: '#ccc', 
    },
    card: {
        backgroundColor: '#12263A', 
        borderRadius: 10,
        padding: 20,
        width: '90%', 
        alignItems: 'center',
        justifyContent: 'center',
    },
    questionText: {
        fontSize: 18,
        marginBottom: 20,
        textAlign: 'center',
        color: '#F4EDEA', 
        fontWeight: 'bold',
    },
    input: {
        height: 40,
        borderColor: '#000000', 
        borderWidth: 1,
        borderRadius: 5,
        paddingHorizontal: 10,
        marginBottom: 20,
        width: '100%',
        color: '#ccc',
    },
    button: {
        backgroundColor: '#1899D6', // Matched with Homebutton
        paddingVertical: 12, // Adjusted padding
        paddingHorizontal: 24, // Adjusted padding
        width: '100%',
        borderRadius: 5,
        marginBottom: 10,
    },
    buttonfinish: {
        backgroundColor: 'rgba(255, 0, 0, 0.85)', // Adjusted opacity
        paddingVertical: 12, // Adjusted padding
        paddingHorizontal: 24, // Adjusted padding
        width: '100%',
        borderRadius: 5,
        marginBottom: 10,
    },
    button1: {
        backgroundColor: '#007bff',
        paddingVertical: 12, // Adjusted padding
        paddingHorizontal: 24, // Adjusted padding
        width: '49%',
        borderRadius: 5,
        marginBottom: 10,
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
        textAlign: 'center',
    },
    resultText: {
        fontSize: 16,
        marginTop: 10,
        color: '#FFFFFF', // Adjusted color to match buttonText
    },
    completedText: {
        fontSize: 18,
        fontWeight: 'bold',
    },
    buttonContainer: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        width: '100%',
    },
    backgroundImage: {
        height: '100%',
        width: '100%',
    },
});

export default TriviaStyles;
