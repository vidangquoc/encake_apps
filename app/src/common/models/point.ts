import {PointImage} from './point-image';
import {Sound} from './sound';
import {Example} from './example';
import {Question} from './question';

class Point{
  id: number;
  content: string;
  googleSearchKey: string;
  meaningInEnglish: string;
  meaning: string;
  pronunciation: string;
  splitContent: string;
  pointType: string;
  isPrivate: boolean;
  isValid: boolean;
  isInBag: boolean;
  addingUserId: number;
  sound: Sound;
  images: PointImage[];
  mainExample: Example;
  question: Question;
  //review skill
  skillId: number;
  effectivelyReviewedTimes: number;
  reviewedSkill: string;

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

  static fromApiJson(json): Point{

    if( json == null){ return null; }
    
    const jsonImages = json.images || [];
  
    const p = new Point();
    p.id = json.id;
    p.content = json.content;
    p.googleSearchKey = json.google_search_key;
    p.meaningInEnglish = json.meaning_in_english;
    p.meaning = json.meaning;
    p.pronunciation = json.pronunciation;
    p.splitContent = json.split_content;
    p.pointType = json.point_type;
    p.isPrivate = json.is_private;
    p.isValid = json.is_valid;
    p.sound = Sound.fromApiJson(json.sound);
    p.images = jsonImages.map( (jsonImage) => { return PointImage.fromApiJson(jsonImage); });
    p.mainExample = Example.fromApiJson(json.main_example);
    p.question = Question.fromApiJson(json.question);
    p.isInBag = json.is_in_bag;
    p.addingUserId = json.adding_user_id;
    //review skill
    p.skillId = json.skill_id;
    p.reviewedSkill = json.reviewed_skill;
    p.effectivelyReviewedTimes = json.effectively_reviewed_times;

    return p;
  }

}

export {Point}
