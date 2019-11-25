class Level{
  constructor(properties){
    this.position = properties.position;
    this.highestScore = properties.highestScore;
  }
}

Level.fromApiJson = (json) => {
  
  if(!json){
    return null;
  }

  return new Level({
    position: json.position,
    highestScore: json.highest_score,
  });
}

export {Level}