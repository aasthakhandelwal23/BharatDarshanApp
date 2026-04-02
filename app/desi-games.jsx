import { useEffect, useRef, useState } from "react";
import {
  Animated,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Background from "../components/Background";
import DashboardWrapper from "../components/DashboardWrapper";
import bharatDarshanQuestions from "../data/bharatDarshanQuestions";

const GOLD = "#f5c16c";
const CARD_BG = "rgba(70, 40, 20, 0.55)";

export default function DesiGames() {
  const [quiz, setQuiz] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(null);
  const [started, setStarted] = useState(false);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(20)).current;

  useEffect(() => {
    const shuffled = [...bharatDarshanQuestions].sort(
      () => 0.5 - Math.random()
    );
    setQuiz(shuffled.slice(0, 10));
  }, []);

  const showFeedback = () => {
    fadeAnim.setValue(0);
    slideAnim.setValue(20);

    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const handleOptionPress = (option) => {
    const correct = option === quiz[currentIndex].answer;
    setSelected(option);
    setIsCorrect(correct);

    if (correct) setScore((prev) => prev + 1);

    showFeedback();

    setTimeout(() => {
      if (currentIndex + 1 < quiz.length) {
        setCurrentIndex((prev) => prev + 1);
        setSelected(null);
        setIsCorrect(null);
      } else {
        setShowResult(true);
      }
    }, 1200);
  };

  if (!quiz.length) return null;

  return (
    <Background>
      <DashboardWrapper>
        <View style={styles.center}>
          {!started ? (
            <View style={styles.card}>
              <Text style={styles.title}>
                Ready to Play? 🎮
              </Text>
              <Text style={styles.subtitle}>
                10 fun questions on Indian culture & history
              </Text>

              <TouchableOpacity
                style={styles.primaryButton}
                onPress={() => setStarted(true)}
              >
                <Text style={styles.primaryButtonText}>Start Quiz</Text>
              </TouchableOpacity>
            </View>
          ) : !showResult ? (
            <>
              <View style={styles.infoRow}>
                <Text style={styles.score}>Score: {score}</Text>
                <Text style={styles.counter}>
                  {currentIndex + 1} / 10
                </Text>
              </View>

              <View style={styles.card}>
                <Text style={styles.question}>
                  {quiz[currentIndex].question}
                </Text>

                {quiz[currentIndex].options.map((option, index) => {
                  const selectedThis = selected === option;

                  return (
                    <TouchableOpacity
                      key={index}
                      style={[
                        styles.option,
                        selectedThis &&
                          (option === quiz[currentIndex].answer
                            ? styles.correct
                            : styles.wrong),
                      ]}
                      onPress={() => handleOptionPress(option)}
                      disabled={selected !== null}
                    >
                      <Text style={styles.optionText}>{option}</Text>
                    </TouchableOpacity>
                  );
                })}
              </View>

              {selected && (
                <Animated.View
                  style={[
                    styles.feedbackBox,
                    isCorrect
                      ? styles.feedbackCorrect
                      : styles.feedbackWrong,
                    {
                      opacity: fadeAnim,
                      transform: [{ translateY: slideAnim }],
                    },
                  ]}
                >
                  <Text style={styles.feedbackTitle}>
                    {isCorrect ? "Correct! 🎉" : "Oops 😬"}
                  </Text>
                  <Text style={styles.feedbackText}>
                    {isCorrect
                      ? "Great job!"
                      : `Answer: ${quiz[currentIndex].answer}`}
                  </Text>
                </Animated.View>
              )}
            </>
          ) : (
            <View style={styles.card}>
              <Text style={styles.title}>Quiz Completed 🎊</Text>
              <Text style={styles.resultText}>
                Your Score: {score} / 10
              </Text>

              <TouchableOpacity
                style={styles.primaryButton}
                onPress={() => {
                  const shuffled = [...bharatDarshanQuestions].sort(
                    () => 0.5 - Math.random()
                  );
                  setQuiz(shuffled.slice(0, 10));
                  setCurrentIndex(0);
                  setScore(0);
                  setSelected(null);
                  setIsCorrect(null);
                  setShowResult(false);
                  setStarted(false);
                }}
              >
                <Text style={styles.primaryButtonText}>
                  Play Again 🔁
                </Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </DashboardWrapper>
    </Background>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
  },

  card: {
    backgroundColor: CARD_BG,
    borderRadius: 24,
    padding: 22,
    borderWidth: 1.5,
    borderColor: GOLD,
    marginBottom: 20,
  },

  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 14,
  },

  score: {
    color: GOLD,
    fontWeight: "700",
  },

  counter: {
    color: "#f3e9ff",
  },

  title: {
    fontSize: 26,
    color: GOLD,
    fontWeight: "800",
    textAlign: "center",
    marginBottom: 10,
  },

  subtitle: {
    color: "#f3e9ff",
    textAlign: "center",
    marginBottom: 22,
  },

  question: {
    fontSize: 20,
    color: GOLD,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 20,
  },

  primaryButton: {
    backgroundColor: "#a36a12",
    paddingVertical: 14,
    borderRadius: 40,
    alignItems: "center",
  },

  primaryButtonText: {
    color: "#fff4d6",
    fontWeight: "800",
    fontSize: 16,
  },

  option: {
    paddingVertical: 14,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: GOLD,
    marginBottom: 12,
    backgroundColor: "rgba(255,255,255,0.06)",
  },

  optionText: {
    color: "#fff",
    textAlign: "center",
    fontSize: 16,
  },

  correct: {
    backgroundColor: "#3fa96b",
  },

  wrong: {
    backgroundColor: "#c2410c",
  },

  feedbackBox: {
    padding: 16,
    borderRadius: 18,
    alignItems: "center",
  },

  feedbackCorrect: {
    backgroundColor: "#3fa96b",
  },

  feedbackWrong: {
    backgroundColor: "#c2410c",
  },

  feedbackTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "800",
  },

  feedbackText: {
    color: "#fff",
    marginTop: 4,
    textAlign: "center",
  },

  resultText: {
    color: "#fff",
    textAlign: "center",
    fontSize: 20,
    marginBottom: 20,
  },
});
