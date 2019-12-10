class Level{
  position: number;
  highestScore: number;

  static fromApiJson(json): Level{
    if(!json) return null;
    
    const level = new Level();
    level.position = json.position;
    level.highestScore = json.highest_score;
    
    return level;
  } 
}

export {Level}