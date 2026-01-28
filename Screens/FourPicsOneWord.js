import React, { useState, useEffect } from 'react';
import { View, Text, Image, TouchableOpacity, TextInput, ImageBackground } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import styles from '../Styles/FourPicsStyles'; 
import Fino from '../Data/questionsFino'; 
import LoadingScreen from './LoadingScreen'; 

const FourPicsOneWord = () => {
    const navigation = useNavigation();

    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [answer, setAnswer] = useState(''); 
    const [totalScore, setTotalScore] = useState(0);
    const [timer, setTimer] = useState(60); 
    const [isLoading, setIsLoading] = useState(true); 
    const [userAnswers, setUserAnswers] = useState([]); 
    const [isSubmitDisabled, setIsSubmitDisabled] = useState(true); 
    const [isCheckDisabled, setIsCheckDisabled] = useState(true); 
    const [isNextDisabled, setIsNextDisabled] = useState(true); 
    const isLastQuestion = currentQuestionIndex === Fino.length - 1;

    // Function to handle checking the answer
    const checkAnswer = () => {
        const correctAnswerText = Fino[currentQuestionIndex].questionAnswer;
        const userEnteredAnswer = answer.trim().toLowerCase();

        if (userEnteredAnswer === correctAnswerText.toLowerCase()) {
            setTotalScore(totalScore + 1);
        }

        setUserAnswers([...userAnswers, answer]); 
        setIsCheckDisabled(true); 
        setIsNextDisabled(false); 
    };

    // Function to handle moving to the next question
    const handleNextQuestion = () => {
        setCurrentQuestionIndex(currentQuestionIndex + 1);
        setAnswer('');
        setTimer(60); 
        setIsSubmitDisabled(true); 
        setIsNextDisabled(true); 
        setIsCheckDisabled(false); 
    };

    // Function to handle timer expiration
    useEffect(() => {
        if (timer === 0) {
            handleNextQuestion();
        } else {
            const interval = setInterval(() => {
                setTimer((prevTimer) => prevTimer - 1);
            }, 1000);

            return () => clearInterval(interval);
        }
    }, [timer]);

    // Function to handle completing the practice
    const handlePracticeCompleted = () => {
        navigation.navigate('FinScreen', { Fino: Fino, totalScore: totalScore, userAnswers: userAnswers });
    };

    useEffect(() => {
        setTimeout(() => {
            setIsLoading(false);
        }, 1000);
    }, []);

    // Enable or disable submit button based on whether answer is provided
    useEffect(() => {
        setIsSubmitDisabled(answer.trim() === '');
    }, [answer]);

    // Enable or disable check button based on whether an answer is provided
    useEffect(() => {
        setIsCheckDisabled(answer.trim() === '');
    }, [answer]);

    return (
        <ImageBackground source={require('../assets/bg.png')} style={styles.backgroundImage}>
            <View style={styles.container}>
                {isLoading ? (
                    <LoadingScreen /> 
                ) : (
                    <View style={styles.card}>
                        <Text style={styles.timerText}>Time Left: {timer} seconds</Text>
                        <View style={styles.imageContainer}>
                            {Fino[currentQuestionIndex].images.map((image, index) => (
                                <Image key={index} source={image} style={styles.image} />
                            ))}
                        </View>
                        
                        <TextInput
                            style={styles.input}
                            placeholder="Enter your answer"
                            onChangeText={(text) => setAnswer(text)}
                            value={answer}
                        />

                        <TouchableOpacity
                            style={[styles.button, isCheckDisabled && styles.disabledButton]}
                            onPress={checkAnswer}
                            disabled={isCheckDisabled}
                        >
                            <Text style={styles.buttonText}>Check Answer</Text>
                        </TouchableOpacity>

                        {!isLastQuestion && (
                            <TouchableOpacity
                                style={[styles.button, isNextDisabled && styles.disabledButton]}
                                onPress={handleNextQuestion}
                                disabled={isNextDisabled}
                            >
                                <Text style={styles.buttonText}>Next</Text>
                            </TouchableOpacity>
                        )}

                        {isLastQuestion && (
                            <TouchableOpacity
                                style={[styles.buttonfinish, isSubmitDisabled && styles.disabledButton]}
                                onPress={handlePracticeCompleted}
                                disabled={isSubmitDisabled}
                            >
                                <Text style={styles.buttonText}>Finish</Text>
                            </TouchableOpacity>
                        )}
                    </View>
                )}
            </View>
        </ImageBackground>
    );
};

export default FourPicsOneWord;
