import React, {useEffect} from 'react';

interface AssertingQuestionSetterProps{
  question: string;
  onAssertingQuestionSet: (question: string) => void;
}

export const AssertingQuestionSetter: React.FC<AssertingQuestionSetterProps> = ({
  question,
  onAssertingQuestionSet,
}) => {

  useEffect(()=>{
    onAssertingQuestionSet(question);
  });

  return null;
}