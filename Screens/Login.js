import React, { useState } from 'react'
import { Text, View, Button, TextInput, Alert, ImageBackground } from 'react-native'
import Styles from '../Styles/Styles'

function Login({ navigation }) {
  const [userName, setUserName] = useState('')
  const [password, setPassword] = useState('')

  
  const Accounts = [
    { id: 1, userName: 'admin', password: 'admin' },
    { id: 2, userName: 'Admin', password: 'Admin'}
  ]

  function loginFunction() {
    const findUser = Accounts.find(item => item.userName === userName && item.password === password)
    if (findUser) {
      navigation.navigate('Home')
    } else {
      Alert.alert("Invalid UserName/Password")
    }
    setUserName('');
    setPassword('');
  }

  return (
    <View style={Styles.LoginMaincontainer}>
    <ImageBackground source={{ uri: 'https://4kwallpapers.com/images/wallpapers/mount-fuji-volcano-japan-river-reflection-boat-couple-5k-1170x2532-5440.jpg' }} style=  {Styles.Loginbackground}>
      <View style={Styles.LoginContainer}>
        <Text style={Styles.Logintitle}>Login</Text>
        <View style={Styles.inputContainer}>
          <TextInput
            style={Styles.Logininput}
            placeholder="Username"
            onChangeText={text => setUserName(text)}
            value={userName}
          />
        </View>
        <View style={Styles.inputContainer}>
          <TextInput
            style={Styles.Logininput}
            placeholder="Password"
            secureTextEntry={true}
            onChangeText={text => setPassword(text)}
            value={password}
          />
        </View>
        <Button style={Styles.LoginButton} title="Login" onPress={loginFunction} />
      </View>
    </ImageBackground>
  </View>
  )
}

export default Login;
