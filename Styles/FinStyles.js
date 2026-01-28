import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  scrollViewContainer: {
    flexGrow: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 20,
    paddingVertical: 30,
  },
  heading: {
    fontSize: 30,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  totalScore: {
    fontSize: 23,
    marginBottom: 20,
    textAlign: 'center',
  },
  timer: {
    fontSize: 20,
    color: 'red',
    marginBottom: 10,
    textAlign: 'center', 
  },
  answerContainer: {
    marginBottom: 20,
    borderRadius: 10,
    padding: 20,
    backgroundColor: '#f9f9f9',
    opacity: 0.9, 
  },
  correctContainer: {
    backgroundColor: 'lightgreen',
  },
  wrongContainer: {
    backgroundColor: 'lightcoral',
  },
  questionText: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  imagesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  image: {
    width: 60,
    height: 60,
    borderRadius: 8,
  },
  answerText: {
    fontSize: 15,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  correct: {
    color: 'green',
  },
  wrong: {
    color: 'red',
  },
  button: {
    backgroundColor: '#007bff',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default styles;