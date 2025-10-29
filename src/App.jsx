import React, { useState, useEffect } from "react";
import NavigationBar from "./components/NavigationBar";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import QuestionCard from "./components/QuestionCard";
import SettingsModal from "./components/SettingsModal";

// Function to shuffle and repeat questions
function generateQuestions(sourceQuestions, count) {
  const result = [];
  const shuffled = [...sourceQuestions].sort(() => Math.random() - 0.5);

  for (let i = 0; i < count; i++) {
    const question = { ...shuffled[i % shuffled.length] };
    question.displayId = i + 1;
    question.originalId = question.id;

    // Ensure no adjacent repeats
    if (i > 0 && result[i - 1].originalId === question.originalId) {
      // Find a different question
      for (let j = 0; j < shuffled.length; j++) {
        if (shuffled[j].id !== result[i - 1].originalId) {
          const newQ = { ...shuffled[j] };
          newQ.displayId = i + 1;
          newQ.originalId = newQ.id;
          result.push(newQ);
          break;
        }
      }
    } else {
      result.push(question);
    }
  }

  return result;
}

export default function App() {
  const [showSettings, setShowSettings] = useState(true);
  const [settings, setSettings] = useState({
    subject: "VNR202",
    questionCount: 30,
    duration: 30,
    questionsPerPage: 5,
  });

  const [questions, setQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [bookmarks, setBookmarks] = useState(new Set());
  const [answers, setAnswers] = useState({});
  const [remaining, setRemaining] = useState(30 * 60);

  // Load questions from JSON
  useEffect(() => {
    if (!showSettings && questions.length === 0) {
      console.log("Loading subject:", settings.subject);
      fetch(`/subjects/${settings.subject}.json`)
        .then((res) => {
          if (!res.ok) {
            throw new Error(`HTTP error! status: ${res.status}`);
          }
          return res.json();
        })
        .then((data) => {
          console.log("Loaded data:", data);
          if (!data.questions || data.questions.length === 0) {
            throw new Error("No questions found in JSON file");
          }
          const generated = generateQuestions(
            data.questions,
            settings.questionCount
          );
          console.log("Generated questions:", generated.length);
          setQuestions(generated);
        })
        .catch((err) => {
          console.error("Error loading questions:", err);
          alert(`Error loading ${settings.subject}: ${err.message}`);
        });
    }
  }, [showSettings, settings]);

  // Timer
  useEffect(() => {
    if (!showSettings && remaining > 0) {
      const t = setInterval(() => {
        setRemaining((r) => (r > 0 ? r - 1 : 0));
      }, 1000);
      return () => clearInterval(t);
    }
  }, [showSettings, remaining]);

  const handleSettingsSave = (newSettings) => {
    setSettings(newSettings);
    setRemaining(newSettings.duration * 60);
    setShowSettings(false);
    setQuestions([]);
    setAnswers({});
    setBookmarks(new Set());
    setCurrentQuestionIndex(0);
  };

  function toggleBookmark(id) {
    setBookmarks((prev) => {
      const copy = new Set(prev);
      if (copy.has(id)) copy.delete(id);
      else copy.add(id);
      return copy;
    });
  }

  function setAnswer(qid, idx) {
    setAnswers((prev) => ({ ...prev, [qid]: idx }));
  }

  function fmtTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}m : ${s.toString().padStart(2, "0")}s`;
  }

  // Navigation functions
  const goToPrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const goToNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  // Calculate current page and questions to display
  const questionsPerPage =
    settings.questionsPerPage === "all"
      ? questions.length
      : settings.questionsPerPage;
  const currentPage = Math.floor(currentQuestionIndex / questionsPerPage);
  const startIdx = currentPage * questionsPerPage;
  const endIdx = Math.min(startIdx + questionsPerPage, questions.length);
  const displayQuestions = questions.slice(startIdx, endIdx);

  // Randomized grid numbers (only for sidebar)
  const [gridNumbers] = useState(() => {
    const nums = Array.from({ length: settings.questionCount }, (_, i) => ({
      id: i + 1,
    }));
    return nums.sort(() => Math.random() - 0.5);
  });

  if (showSettings) {
    return (
      <SettingsModal
        isOpen={showSettings}
        onClose={() => {}}
        settings={settings}
        onSave={handleSettingsSave}
      />
    );
  }

  return (
    <div className="app-container">
      <NavigationBar onSettingsClick={() => setShowSettings(true)} />
      <Topbar email={"chautdnde180063@fpt.edu.vn"} />
      <div className="app-root">
        <Sidebar
          current={currentQuestionIndex + 1}
          setCurrent={(idx) => setCurrentQuestionIndex(idx - 1)}
          numbers={gridNumbers}
          remainingLabel={"Thời gian còn lại"}
          remaining={fmtTime(remaining)}
          progress={(remaining / (settings.duration * 60)) * 100}
          answers={answers}
          onPrevious={goToPrevious}
          onNext={goToNext}
          onReload={() => window.location.reload()}
          questionsPerPage={questionsPerPage}
        />
        <div className="main-col">
          <main className="content">
            {displayQuestions.map((q, idx) => (
              <QuestionCard
                key={q.displayId}
                question={q}
                bookmarked={bookmarks.has(q.displayId)}
                onToggleBookmark={() => toggleBookmark(q.displayId)}
                answer={answers[q.displayId]}
                onAnswer={(optIdx) => setAnswer(q.displayId, optIdx)}
              />
            ))}
          </main>
        </div>
      </div>
    </div>
  );
}
