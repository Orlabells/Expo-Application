import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import styles from '../Styles/FinStyles';

const FinScreen = ({ route }) => {
    const { Fino, totalScore, userAnswers } = route.params;
    const navigation = useNavigation();
    
    const [timer, setTimer] = useState(58); 
    const [timerExpired, setTimerExpired] = useState(false); // State to track if timer has expired

    useEffect(() => {
        const interval = setInterval(() => {
            setTimer((prevTimer) => prevTimer - 1);
        }, 1000);

        return () => clearInterval(interval); // Clear interval when component unmounts
    }, []);

    useEffect(() => {
        if (timer === 0) {
            setTimerExpired(true);
            setTimeout(() => {
                navigation.navigate('Home'); // Navigate to Home after timer expires
            }, 1000); 
        }
    }, [timer]);

    const handleNavigateHome = () => {
        navigation.navigate('Home');
    };

    if (!Fino || Fino.length === 0) {
        return (
            <View style={styles.container}>
                <Text>No data available</Text>
                <TouchableOpacity style={styles.button} onPress={handleNavigateHome}>
                    <Text style={styles.buttonText}>Go to Home</Text>
                </TouchableOpacity>
            </View>
        );
    }

    return (
        <ScrollView contentContainerStyle={styles.scrollViewContainer}>
            <>
                <Text style={styles.heading}>Congratulations!</Text>
                <Text style={styles.totalScore}>Total Score: {totalScore}</Text>
                <Text style={styles.timer}>Time Left for Viewing Answers: {timer} seconds</Text>
                {Fino.map((item, index) => (
                    <View key={index} style={[styles.answerContainer, , userAnswers[index].toLowerCase() === item.questionAnswer.toLowerCase() ? styles.correctContainer : styles.wrongContainer]}>
                        <Text style={styles.questionText}>{item.question}</Text>
                        <View style={styles.imagesContainer}>
                            {item.images.map((image, imgIndex) => (
                                <Image key={imgIndex} source={image} style={styles.image} />
                            ))}
                        </View>
                        <Text style={styles.answerText}>
                            Your Answer: {userAnswers[index]}
                        </Text>
                        <Text style={[styles.answerText, userAnswers[index].toLowerCase() === item.questionAnswer.toLowerCase() ? styles.correct : styles.wrong]}>
                            {userAnswers[index].toLowerCase() === item.questionAnswer.toLowerCase() ? 'Correct' : 'Incorrect'}
                        </Text>
                    </View>
                ))}
                <TouchableOpacity style={styles.button} onPress={handleNavigateHome}>
                    <Text style={styles.buttonText}>Go to Home</Text>
                </TouchableOpacity>
            </>
        </ScrollView>
    );
};

export default FinScreen;