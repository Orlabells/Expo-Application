import { StyleSheet } from "react-native";

const Styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f8f8f8', 
  },

  //LOGIN
  LoginMaincontainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  Loginbackground: {
    flex: 1,
    resizeMode: 'cover',
    justifyContent: 'center',
    width: '100%',
  },
  LoginContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E0E0E0', 
    borderRadius: 10,
    padding: 20,
    alignSelf: 'center',
    width: 250, 
    maxWidth: 850, 
  },
  Logintitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333333',
  },
  inputContainer: {
    width: '100%',
    marginBottom: 20,
  },
  Logininput: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 5,
    paddingHorizontal: 15,
    paddingVertical: 12,
    fontSize: 16,
    color: '#333333',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  inputField: {
    borderWidth: 1,
    borderColor: 'black',
    width: 250,
    height: 40,
    paddingHorizontal: 10,
    marginBottom: 20,
    borderRadius: 5,
    backgroundColor: 'white',
  },
  embossedBackground: {
    backgroundColor: 'white', 
    borderRadius: 10,
    padding: 20, 
    shadowColor: '#000', 
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5, 
  },
  Loginbutton : {
    marginTop: 5,
    backgroundColor: '#007bff',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 5,
    marginBottom: 10,
  },

  //SPLASH
  SplashScreentext: {
    fontSize: 50,
    backgroundColor: 'rgba(255, 255, 255, 0.7)',
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: [{ translateX: -100 }, { translateY: -100 }], 
    borderColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 20,
    padding: 20,
  },
  SplashImage : {
    width: '100%',
    height: '100%',

  },
});

export default Styles;
