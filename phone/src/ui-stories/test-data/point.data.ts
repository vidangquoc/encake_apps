import images from './point-illustrating-images.data';
import elephant_sound from './sounds/elephant.mp3';
import doctor_sound from './sounds/doctor.mp3';
import love_sound from './sounds/love.mp3';
import hate_sound from './sounds/hate.mp3';
import kick_sound from './sounds/kick.mp3';
import elephant_example_sound from './sounds/elephant_example.mp3';
import doctor_example_sound from './sounds/doctor_example.mp3';
import kick_example_sound from './sounds/kick_example.mp3';
import love_example_sound from './sounds/love_example.mp3';
import hate_example_sound from './sounds/hate_example.mp3';
import {Point} from '../../common/models/point';
import {Example} from '../../common/models/example';
import {Question} from '../../common/models/question';
import {Answer} from '../../common/models/answer';
import {Sound} from '../../common/models/sound';

let pointId = 1;
let soundId = 1;
let exampleId = 1;
let questionId = 1;

const buildPoint = (params) => 
{
  return Object.assign(
    new Point(),
    {
      id: pointId++,
      content: params.content,
      pronunciation: params.pronunciation,
      splitContent: params.splitContent,
      pointType: params.pointType,
      meaning: params.meaning,
      meaningInEnglish: params.meaningInEnglish,
      sound: Object.assign(new Sound(), {
        id: soundId++, 
        url: params.soundUrl,
      }),
      reviewedSkill: params.reviewedSkill,
      images: images,
      mainExample: Object.assign( new Example(), {
        id: exampleId++,
        content: params.exampleContent,
        meaning: params.exampleMeaning,
        sound: Object.assign(new Sound(),{
          id: soundId++, 
          url: params.exampleSoundUrl,
        }),
      }),
      question: Object.assign( new Question(), {
        id: questionId++,
        questionType: params.questionType,
        content: params.question,
        answer: params.answer,
        rightAnswerId: params.rightAnswerId,
        answers: [
          Object.assign(new Answer(), {
            id: 1,
            content: params.answers[0],
          }),
          Object.assign(new Answer(), {
            id: 2,
            content: params.answers[1],
          }),
          Object.assign(new Answer(), {
            id: 3,
            content: params.answers[2],
          })
        ]
      })
    }
  );
};

const changeReviewedSkillOfPoints = (points, reviewedSkill, grammarQuestionType) => {
  for( const point of points ){
    if( !reviewedSkill && point.originalReviewedSkill ){
      point.reviewedSkill = point.originalReviewedSkill;
    }else{
      point.originalReviewedSkill = point.reviewedSkill;
      point.reviewedSkill = reviewedSkill;  
    }
    if( grammarQuestionType ){
      if( !reviewedSkill && point.question.originalQuestionType ){
        point.question.questionType = grammarQuestionType;
      }else{
        point.question.originalQuestionType = point.question.questionType;
        point.question.questionType = grammarQuestionType;
      }
    }
    point.isPrivate = false;
  }
}

const interpretParams = {
  content: 'elephant',
  pronunciation: 'ˈel.ɪ.fənt',
  splitContent: 'e.le.phant',
  pointType: 'n',
  meaningInEnglish: 'A biggest type of animals',
  meaning: 'con voi',
  soundUrl: elephant_sound,
  reviewedSkill: 'interpret',
  exampleContent: 'An elephant is a heavy plant-eating mammal with a prehensile trunk, long curved ivory tusks, and large ears, native to Africa and southern Asia. It is the largest living land animal.',
  exampleMeaning: 'Một con voi là một động vật có vú ăn thực vật nặng với thân cây có tiền sử, ngà dài cong ngà và đôi tai lớn, có nguồn gốc từ Châu Phi và Nam Á. Nó là động vật sống trên cạn lớn nhất.',
  exampleSoundUrl: elephant_example_sound,
  questionType: 'choosing',
  question: 'It {...} an elephant',
  answer: 'is',
  answers: ['am', 'is', 'are'],
  rightAnswerId: 2,
}

const interpret = buildPoint(interpretParams);

const expression = buildPoint({
  content: "To pull someone's leg",
  pronunciation: '',
  splitContent: '',
  pointType: 'exp',
  meaning: 'chọc ghẹo ai',
  soundUrl: elephant_sound,
  reviewedSkill: 'interpret',
  exampleContent: 'He keeps pulling my leg everyday',
  exampleMeaning: 'Anh ta cứ chọc ghẹo tôi mỗi ngày',
  exampleSoundUrl: doctor_example_sound,
  questionType: 'choosing',
  question: 'He keeps {...} my leg. That is really annoy me',
  answer: 'pull',
  answers: ['pull', 'hold', 'love'],
  rightAnswerId: 1,
});

const grammar_choosing = buildPoint({
  content: 'doctor',
  pronunciation: 'dɔktə',
  splitContent: 'doc.tor',
  pointType: 'n',
  meaning: 'bác sĩ',
  soundUrl: doctor_sound,
  reviewedSkill: 'grammar',
  exampleContent: 'A doctor is comming',
  exampleMeaning: 'Một bác sĩ đang đi đến',
  exampleSoundUrl: doctor_example_sound,
  questionType: 'choosing',
  question: 'They {...} doctors',
  answer: 'is',
  answers: ['am', 'is', 'are'],
  rightAnswerId: 3,
});

const grammar_filling_in = buildPoint({
  content: 'doctor',
  pronunciation: 'dɔktə',
  splitContent: 'doc.tor',
  pointType: 'n',
  meaning: 'bác sĩ',
  soundUrl: doctor_sound,
  reviewedSkill: 'grammar',
  exampleContent: 'A doctor is comming',
  exampleMeaning: 'Một bác sĩ đang đi đến',
  exampleSoundUrl: doctor_example_sound,
  questionType: 'filling_in',
  question: 'They {...} doctors',
  answer: 'are',
  answers: ['am', 'is', 'are'],
  rightAnswerId: 3,
});

const grammar_filling_in_right_form = buildPoint({
  content: 'kick',
  pronunciation: 'kik',
  splitContent: 'kick',
  pointType: 'v',
  meaning: 'đá',
  soundUrl: kick_sound,
  reviewedSkill: 'grammar',
  exampleContent: 'She kicks me every day',
  exampleMeaning: 'Cô ấy đá tôi mỗi ngày',
  exampleSoundUrl: kick_example_sound,
  questionType: 'filling_in_right_form',
  question: 'She {...} (kick) me every day',
  answer: 'kicks',
  answers: ['kicks', 'kicking', 'kick'],
  rightAnswerId: 1,
});

const sentence_dictate = buildPoint({
  content: 'love',
  pronunciation: 'lʌv',
  splitContent: 'lo.ve',
  pointType: 'v',
  meaning: 'yêu',
  soundUrl: love_sound,
  reviewedSkill: 'sentence_dictate',
  exampleContent: 'She loves me a lot',
  exampleMeaning: 'Cô ấy yêu tôi rất nhiều',
  exampleSoundUrl: love_example_sound,
  questionType: 'filling_in_right_form',
  question: 'She {...} (love) him',
  answer: 'loves',
  answers: ['love', 'loves', 'loving'],
  rightAnswerId: 2,
});

const sentence_listen_and_repeat = buildPoint({
  content: 'hate',
  pronunciation: 'heit',
  splitContent: 'ha.te',
  pointType: 'v',
  meaning: 'ghét',
  soundUrl: hate_sound,
  reviewedSkill: 'sentence_listen_and_repeat',
  exampleContent: 'She hates him a lot',
  exampleMeaning: 'Cô ấy ghét anh ta rất nhiều',
  exampleSoundUrl: hate_example_sound,
  questionType: 'filling_in_right_form',
  question: 'She {...} (hate) him',
  answer: 'hates',
  answers: ['hate', 'hating', 'hates'],
  rightAnswerId: 3,
});

const pointTypes = {
  n: 'Danh Tu',
  v: 'Dong Tu',
  adj: 'Tinh Tu',
  adv: 'Gioi Tu',
}

const points = [interpret, expression, grammar_choosing, grammar_filling_in, grammar_filling_in_right_form, sentence_dictate, sentence_listen_and_repeat];

export default interpret;

export{
  interpret,
  grammar_choosing,
  grammar_filling_in,
  grammar_filling_in_right_form,
  sentence_dictate,
  sentence_listen_and_repeat,
  points,
  pointTypes,
  changeReviewedSkillOfPoints,
  buildPoint,
  interpretParams,
}