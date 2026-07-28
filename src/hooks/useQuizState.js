import { useReducer, useCallback, useEffect } from 'react';
import { getTopicById } from '../data/topics';

const BEST_SCORES_KEY = 'scibuddy_bestScores';
const BADGES_KEY = 'scibuddy_badges';
const HAS_ONBOARDED_KEY = 'scibuddy_hasOnboarded';

function loadBestScores() {
  try {
    return JSON.parse(localStorage.getItem(BEST_SCORES_KEY)) || {};
  } catch {
    return {};
  }
}

function loadBadges() {
  try {
    return JSON.parse(localStorage.getItem(BADGES_KEY)) || [];
  } catch {
    return [];
  }
}

function loadHasOnboarded() {
  try {
    return JSON.parse(localStorage.getItem(HAS_ONBOARDED_KEY)) || false;
  } catch {
    return false;
  }
}

const initialState = {
  screen: 'onboarding', // onboarding | subjects | question | results
  topicId: null,
  questionIndex: 0,
  score: 0,
  streak: 0,
  selectedIndex: null,
  isCorrect: null,
  showHint: false,
  showStreakPopup: false,
  bestScores: loadBestScores(),
  badges: loadBadges(),
};

function reducer(state, action) {
  switch (action.type) {
    case 'START_QUIZ':
      return {
        ...state,
        screen: 'question',
        topicId: action.topicId,
        questionIndex: 0,
        score: 0,
        streak: 0,
        selectedIndex: null,
        isCorrect: null,
        showHint: false,
        showStreakPopup: false,
      };

    case 'FINISH_ONBOARDING':
      localStorage.setItem(HAS_ONBOARDED_KEY, JSON.stringify(true));
      return { ...state, screen: 'subjects' };

    case 'SHOW_ONBOARDING':
      return { ...state, screen: 'onboarding' };

    case 'ANSWER': {
      const topic = getTopicById(state.topicId);
      const question = topic.questions[state.questionIndex];
      const isCorrect = action.index === question.correctIndex;
      const streak = isCorrect ? state.streak + 1 : 0;
      return {
        ...state,
        selectedIndex: action.index,
        isCorrect,
        score: isCorrect ? state.score + 1 : state.score,
        streak,
        showStreakPopup: isCorrect && streak > 0 && streak % 3 === 0,
        showHint: false,
      };
    }

    case 'DISMISS_STREAK_POPUP':
      return { ...state, showStreakPopup: false };

    case 'NEXT_QUESTION': {
      const topic = getTopicById(state.topicId);
      const nextIndex = state.questionIndex + 1;
      if (nextIndex >= topic.questions.length) {
        return { ...state, screen: 'results' };
      }
      return {
        ...state,
        questionIndex: nextIndex,
        selectedIndex: null,
        isCorrect: null,
        showHint: false,
      };
    }

    case 'SHOW_HINT':
      return { ...state, showHint: true };

    case 'HIDE_HINT':
      return { ...state, showHint: false };

    case 'RESTART_TOPIC':
      return {
        ...state,
        screen: 'question',
        questionIndex: 0,
        score: 0,
        streak: 0,
        selectedIndex: null,
        isCorrect: null,
        showHint: false,
        showStreakPopup: false,
      };

    case 'GO_SUBJECTS':
      return { ...state, screen: 'subjects', topicId: null };

    case 'SAVE_RESULT': {
      const bestScores = {
        ...state.bestScores,
        [action.topicId]: Math.max(state.bestScores[action.topicId] || 0, action.score),
      };
      let badges = state.badges;
      if (action.isPerfect && !badges.includes(action.topicId)) {
        badges = [...badges, action.topicId];
      }
      return { ...state, bestScores, badges };
    }

    default:
      return state;
  }
}

export function useQuizState() {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    localStorage.setItem(BEST_SCORES_KEY, JSON.stringify(state.bestScores));
  }, [state.bestScores]);

  useEffect(() => {
    localStorage.setItem(BADGES_KEY, JSON.stringify(state.badges));
  }, [state.badges]);

  // Persist the result the moment a round finishes.
  useEffect(() => {
    if (state.screen === 'results' && state.topicId) {
      const topic = getTopicById(state.topicId);
      dispatch({
        type: 'SAVE_RESULT',
        topicId: state.topicId,
        score: state.score,
        isPerfect: state.score === topic.questions.length,
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.screen]);

  const finishOnboarding = useCallback(() => dispatch({ type: 'FINISH_ONBOARDING' }), []);
  const showOnboarding = useCallback(() => dispatch({ type: 'SHOW_ONBOARDING' }), []);
  const startQuiz = useCallback((topicId) => dispatch({ type: 'START_QUIZ', topicId }), []);
  const answer = useCallback((index) => dispatch({ type: 'ANSWER', index }), []);
  const nextQuestion = useCallback(() => dispatch({ type: 'NEXT_QUESTION' }), []);
  const dismissStreakPopup = useCallback(() => dispatch({ type: 'DISMISS_STREAK_POPUP' }), []);
  const showHint = useCallback(() => dispatch({ type: 'SHOW_HINT' }), []);
  const hideHint = useCallback(() => dispatch({ type: 'HIDE_HINT' }), []);
  const restartTopic = useCallback(() => dispatch({ type: 'RESTART_TOPIC' }), []);
  const goSubjects = useCallback(() => dispatch({ type: 'GO_SUBJECTS' }), []);

  return {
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
  };
}
