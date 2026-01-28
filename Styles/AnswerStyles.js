import { StyleSheet } from "react-native";

const AnswerStyles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#ffffff', // Matched with container
        padding: 20,
        color: '#ccc',
    },
    heading: {
        fontSize: 22,
        fontWeight: 'bold',
        marginBottom: 20,
        color: '#333333', // Darker text color
    },
    card: {
        backgroundColor: 'rgba(18, 38, 58, 0.85)', // Matched with card
        borderRadius: 10,
        padding: 20,
        marginBottom: 10,
        width: '100%',
    },
    correctCard: {
        backgroundColor: '#c8e6c9', // Adjusted color
    },
    wrongCard: {
        backgroundColor: '#ffcdd2', // Adjusted color
    },
    questionText: {
        fontSize: 16,
        marginBottom: 10,
        fontWeight: 'bold',
    },
    answerText: {
        fontSize: 16,
        marginBottom: 5,
    },
    totalScore: {
        fontSize: 20,
        fontWeight: 'bold',
        marginTop: 20,
        color: '#333333', // Darker text color
    },
    backgroundImage: {
        height: '100%',
        width: '100%',
      },
});

export default AnswerStyles;