import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
} from 'react-native';

const questions = [
  {
    question: 'Jak spędzasz wolny czas?',
    options: ['Sport', 'Czytanie', 'Spotkania z ludźmi', 'Gry/Internet'],
  },
  {
    question: 'Jesteś bardziej:',
    options: ['Ekstrawertykiem', 'Introwertykiem'],
  },
  {
    question: 'Lubisz poznawać nowych ludzi?',
    options: ['Tak', 'Nie', 'Zależy'],
  },
  {
    question: 'Wiek znajomych:',
    options: ['18–24', '25–34', '35–44', '45+'],
  },
  {
    question: 'Tematy rozmów:',
    options: ['Technologia', 'Kultura', 'Codzienność', 'Polityka'],
  },
];

export default function App() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState([]);

  const handleAnswer = (optionIndex: number) => {
    const newAnswers = [...answers, optionIndex];
    if (currentQuestion + 1 < questions.length) {
      setAnswers(newAnswers);
      setCurrentQuestion(currentQuestion + 1);
    } else {
      // Quiz finished
      setAnswers(newAnswers);
      console.log('Quiz ukończony:', newAnswers);
      // Możesz tu wysłać dane do API lub zapisać lokalnie
    }
  };

  if (currentQuestion >= questions.length) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.title}>Dziękujemy za udział w quizie!</Text>
        <Text style={styles.subtitle}>Twoje odpowiedzi: {JSON.stringify(answers)}</Text>
      </SafeAreaView>
    );
  }

  const question = questions[currentQuestion];

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Pytanie {currentQuestion + 1} z {questions.length}</Text>
      <Text style={styles.question}>{question.question}</Text>
      <FlatList
        data={question.options}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item, index }) => (
          <TouchableOpacity
            style={styles.optionButton}
            onPress={() => handleAnswer(index)}
          >
            <Text style={styles.optionText}>{item}</Text>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
  },
  question: {
    fontSize: 18,
    marginBottom: 24,
    textAlign: 'center',
  },
  optionButton: {
    backgroundColor: '#007AFF',
    padding: 16,
    borderRadius: 12,
    marginVertical: 8,
  },
  optionText: {
    color: '#fff',
    fontSize: 16,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    marginTop: 20,
  },
});
