import React, { useEffect } from 'react'
import { Image, Text, View } from 'react-native'
import Styles from '../Styles/Styles'

function SplashScreen({navigation}) {
  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace("Login")
    }, 2000);
    return () => clearTimeout(timer);
  }, [navigation])
  return (
    <View style={Styles.container}>
      <Image
        source={require('../assets/splashScreen.jpg')}
        resizeMode='cover'
        style={Styles.splashImage}
      />
        <Text style={Styles.SplashScreentext}>
          TRIVIA!
        </Text>
    </View>
  )
}

export default SplashScreen
