import {PointImage} from './point-image';
import {Sound} from './sound';
import {Example} from './example';
import {Question} from './question';

class Point{

  constructor(properties){

    this.id = properties.id;
    this.skillId = properties.skillId;
    this.content = properties.content;
    this.googleSearchKey = properties.googleSearchKey;
    this.meaningInEnglish = properties.meaningInEnglish;
    this.meaning = properties.meaning;
    this.pronunciation = properties.pronunciation;
    this.splitContent = properties.splitContent;
    this.pointType = properties.pointType;
    this.isPrivate = properties.isPrivate;
    this.isValid = properties.isValid;
    this.effectivelyReviewedTimes = properties.effectivelyReviewedTimes;
    this.reviewedSkill = properties.reviewedSkill;

    this.sound = properties.sound;
    this.images = properties.images;
    this.mainExample = properties.mainExample;
    this.question = properties.question;
    this.isInBag = properties.isInBag;
    this.addingUserId = properties.addingUserId;
  }

  hasSound(){
    return !!(this.sound && this.sound.url);
  }

  hasExampleSound(){
    return !!(this.mainExample && this.mainExample.sound && this.mainExample.sound.url);
  }

  isSkill(skill){
    return this.reviewedSkill === skill;
  }

  isNotSkill(skill){
    return this.reviewedSkill !== skill;
  }
}

Point.fromApiJson = (json)=>{

  if( json == null){ return null; }
  
  let images = json.images || [];

  return new Point({
    id: json.id,
    skillId: json.skill_id,
    content: json.content,
    googleSearchKey: json.google_search_key,
    meaningInEnglish: json.meaning_in_english,
    meaning: json.meaning,
    pronunciation: json.pronunciation,
    splitContent: json.split_content,
    pointType: json.point_type,
    isPrivate: json.is_private,
    isValid: json.is_valid,
    effectivelyReviewedTimes: json.effectively_reviewed_times,
    reviewedSkill: json.reviewed_skill,
    sound: Sound.fromApiJson(json.sound),
    images: images.map( (json_image) => { return PointImage.fromApiJson(json_image); }),
    mainExample: Example.fromApiJson(json.main_example),
    question: Question.fromApiJson(json.question),
    isInBag: json.is_in_bag,
    addingUserId: json.adding_user_id,
  });     
}

export {Point}
