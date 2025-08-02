'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';

const sampleQuiz = {
  title: 'Sample Quiz: Web Development',
  questions: [
    {
      text: 'What does CSS stand for?',
      options: ['Cascading Style Sheets', 'Creative Style Sheets', 'Computer Style Sheets', 'Colorful Style Sheets'],
      answer: 'Cascading Style Sheets',
    },
    {
      text: 'Which HTML tag is used to define an internal style sheet?',
      options: ['<script>', '<css>', '<style>', '<link>'],
      answer: '<style>',
    },
    {
        text: 'What is the correct syntax for referring to an external script called "xxx.js"?',
        options: ['<script href="xxx.js">', '<script name="xxx.js">', '<script src="xxx.js">', '<script file="xxx.js">'],
        answer: '<script src="xxx.js">',
    },
  ],
};

export function QuizClient() {
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  const handleOptionChange = (questionIndex: number, option: string) => {
    setAnswers({ ...answers, [questionIndex]: option });
  };

  const handleSubmit = () => {
    let newScore = 0;
    sampleQuiz.questions.forEach((q, index) => {
      if (answers[index] === q.answer) {
        newScore++;
      }
    });
    setScore(newScore);
    setSubmitted(true);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">{sampleQuiz.title}</CardTitle>
        <CardDescription>Select the correct answer for each question.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-8">
        {sampleQuiz.questions.map((q, qIndex) => (
          <div key={qIndex} className="space-y-4">
            <p className="font-medium">
              {qIndex + 1}. {q.text}
            </p>
            <RadioGroup
              onValueChange={(value) => handleOptionChange(qIndex, value)}
              value={answers[qIndex]}
              disabled={submitted}
            >
              {q.options.map((option, oIndex) => {
                const isCorrect = submitted && option === q.answer;
                const isSelected = submitted && answers[qIndex] === option;
                const isIncorrect = isSelected && !isCorrect;

                return (
                  <div key={oIndex} className="flex items-center space-x-2">
                    <RadioGroupItem value={option} id={`q${qIndex}o${oIndex}`} />
                    <Label
                      htmlFor={`q${qIndex}o${oIndex}`}
                      className={cn(
                        submitted && 'transition-colors',
                        isCorrect && 'text-green-600 font-bold',
                        isIncorrect && 'text-red-600 line-through'
                      )}
                    >
                      {option}
                    </Label>
                  </div>
                );
              })}
            </RadioGroup>
          </div>
        ))}
        {!submitted ? (
          <Button onClick={handleSubmit}>Submit Quiz</Button>
        ) : (
          <div className="p-4 rounded-md bg-secondary">
            <h3 className="font-bold">Quiz Complete!</h3>
            <p>Your score: {score} out of {sampleQuiz.questions.length}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
