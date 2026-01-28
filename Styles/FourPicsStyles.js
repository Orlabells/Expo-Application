import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  card: {
    backgroundColor: 'rgba(18, 38, 58, 0.85)',
    borderRadius: 10,
    padding: 20,
    alignItems: 'center',
    width: '100%',
  },
  imageContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap', 
    marginBottom: 20,
  },
  image: {
    width: '48%', // Adjusted width to fit two images per row
    height: 100,
    resizeMode: 'cover',
    borderRadius: 10,
    marginBottom: 10, // Added marginBottom for spacing between images
  },
  input: {
    borderWidth: 1,
    borderColor: '#000000',
    borderRadius: 5,
    padding: 10,
    marginBottom: 20,
    width: '80%',
    color: '#6c757d',
  },
  button: {
    backgroundColor: '#007bff',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 5,
    marginBottom: 10,
    marginTop: 10,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  buttonfinish: {
    backgroundColor: '#dc3545',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 5,
    marginBottom: 10,
    marginTop: 10,
  },
  resultText: {
    marginTop: 10,
    fontWeight: 'bold',
    fontSize: 18,
  },
  disabledButton: {
    backgroundColor: '#6c757d',
  },
  backgroundImage: {
    flex: 1,
    resizeMode: 'cover',
    justifyContent: 'center',
    width: '100%',
    height: '100%',
  },
  timerText: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#F99D4E',
  },
});

export default styles;
