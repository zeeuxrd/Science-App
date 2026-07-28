import thinkingMascotVideo from '../assets/mascots/thinking-mascot.mp4';
import errorMascotVideo from '../assets/mascots/error-nascot.mp4';
import correctAnswerMascotVideo from '../assets/mascots/App_Mascot_Illustration_In_a_2D_animation_style_an_orange_cartoon_puppy_eHTEfU5C.mp4';
import cheerleaderMascotVideo from '../assets/mascots/cheerrlede-mascot.mp4';
import fireMascotVideo from '../assets/mascots/you-are-on-fire-mascot.mp4';

export const mascotStates = {
  welcome: { video: correctAnswerMascotVideo, label: 'Welcome', shape: 'blob', color: 'green' },
  thinking: { video: thinkingMascotVideo, label: 'Thinking', shape: 'blob', color: 'blue' },
  correct: { video: correctAnswerMascotVideo, label: 'Correct', shape: 'blob', color: 'green' },
  wrong: { video: errorMascotVideo, label: 'Wrong (encouraging)', shape: 'coral' },
  streak: { video: fireMascotVideo, label: 'Streak', shape: 'star', color: 'gold' },
  complete: { video: cheerleaderMascotVideo, label: 'Quiz Complete', shape: 'star', color: 'gold' },
  hint: { video: thinkingMascotVideo, label: 'Hint', shape: 'blob', color: 'blue' },
  idle: { video: correctAnswerMascotVideo, label: 'Idle', shape: 'blob', color: 'green' },
};
