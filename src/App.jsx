import { topics, getTopicById } from './data/topics';
import { useQuizState } from './hooks/useQuizState';
import OnboardingScreen from './components/OnboardingScreen';
import SubjectsScreen from './components/SubjectsScreen';
import QuestionScreen from './components/QuestionScreen';
import ResultsScreen from './components/ResultsScreen';
import BottomNav from './components/BottomNav';
import './App.css';

function App() {
  const {
    state,
    finishOnboarding,
    showOnboarding,
    startQuiz,
    answer,
    nextQuestion,
    dismissStreakPopup,
    showHint,
    hideHint,
    restartTopic,
    goSubjects,
  } = useQuizState();

  const activeTopic = state.topicId ? getTopicById(state.topicId) : null;

  function handleQuickPlay() {
    const playable = topics.filter((t) => !t.comingSoon);
    const random = playable[Math.floor(Math.random() * playable.length)];
    startQuiz(random.id);
  }

  return (
    <div className="app-shell">
      {state.screen === 'onboarding' && (
        <OnboardingScreen onFinish={finishOnboarding} />
      )}

      {state.screen === 'subjects' && (
        <>
          <SubjectsScreen
            topics={topics}
            bestScores={state.bestScores}
            onSelectTopic={startQuiz}
            onDailyChallenge={handleQuickPlay}
          />
          <BottomNav active="home" onHome={goSubjects} onQuickPlay={handleQuickPlay} badgeCount={state.badges.length} />
        </>
      )}

      {state.screen === 'question' && activeTopic && (
        <QuestionScreen
          topic={activeTopic}
          questionIndex={state.questionIndex}
          question={activeTopic.questions[state.questionIndex]}
          selectedIndex={state.selectedIndex}
          isCorrect={state.isCorrect}
          streak={state.streak}
          showHint={state.showHint}
          showStreakPopup={state.showStreakPopup}
          onAnswer={answer}
          onNext={nextQuestion}
          onShowHint={showHint}
          onHideHint={hideHint}
          onDismissStreak={dismissStreakPopup}
          onBack={goSubjects}
        />
      )}

      {state.screen === 'results' && activeTopic && (
        <ResultsScreen
          topic={activeTopic}
          score={state.score}
          isPerfect={state.score === activeTopic.questions.length}
          onPlayAgain={restartTopic}
          onHome={goSubjects}
        />
      )}
    </div>
  );
}

export default App;
