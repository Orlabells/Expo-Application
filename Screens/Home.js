import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, Pressable, ImageBackground } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import 'react-native-gesture-handler';
import styles from '../Styles/HomeStyle';
import LoadingScreen from './LoadingScreen';

const Home = () => {
  const navigation = useNavigation();
  const [isLoading, setIsLoading] = useState(true);

  const handleLogout = () => {
    navigation.navigate('Login');
  };

  const fetchData = () => {
    setTimeout(() => {
      setIsLoading(false);
    }, 800);
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <ImageBackground source={require('../assets/bg.png')} style={styles.backgroundImage}>
      <View style={styles.container}>
        <View style={styles.Homecontainer}>
          <Text style={styles.Hometitle}>WELCOME!</Text>
          {isLoading ? (
            <LoadingScreen />
          ) : (
            <View style={styles.buttonContainer}>
              <Pressable
                style={({ pressed }) => [
                  styles.homebutton,
                  { backgroundColor: pressed ? '#0056b3' : '#F4D1AE' }
                ]}
                onPress={() => navigation.navigate('Trivia')}
              >
                <Text style={styles.buttonText}>Practice Game</Text>
              </Pressable>
              <Pressable
                style={({ pressed }) => [
                  styles.homebutton,
                  { backgroundColor: pressed ? '#0056b3' : '#06BCC1' } 
                ]}
                onPress={() => navigation.navigate('FourPics')}
              >
                <Text style={styles.buttonText}>4 Pics 1 Word</Text>
              </Pressable>
              
            </View>
          )}
        </View>
        <Pressable
                style={({ pressed }) => [
                  styles.logoutButton,
                  { backgroundColor: pressed ? '#9c0000' : 'red' }
                ]}
                onPress={handleLogout}
              >
                <Text style={styles.buttonText}>Logout</Text>
              </Pressable>
      </View>
    
    </ImageBackground>
  );
}

export default Home;
