'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import { Input } from '@/components/ui/input';
import { generateQuiz, QuizGeneratorOutput } from '@/ai/flows/ai-quiz-generator';
import { Loader2 } from 'lucide-react';

export function QuizClient() {
  const [topic, setTopic] = useState('');
  const [quiz, setQuiz] = useState<QuizGeneratorOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  const handleGenerateQuiz = async () => {
    if (!topic) return;
    setIsLoading(true);
    setQuiz(null);
    setAnswers({});
    setSubmitted(false);
    setScore(0);
    try {
      const result = await generateQuiz({ topic });
      setQuiz(result);
    } catch (error) {
      console.error('Failed to generate quiz:', error);
      // You could show a toast or an error message here
    }
    setIsLoading(false);
  };

  const handleOptionChange = (questionIndex: number, option: string) => {
    setAnswers({ ...answers, [questionIndex]: option });
  };

  const handleSubmit = () => {
    if (!quiz) return;
    let newScore = 0;
    quiz.questions.forEach((q, index) => {
      if (answers[index] === q.answer) {
        newScore++;
      }
    });
    setScore(newScore);
    setSubmitted(true);
  };

  const handleReset = () => {
    setTopic('');
    setQuiz(null);
    setAnswers({});
    setSubmitted(false);
    setScore(0);
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Generate a Quiz</CardTitle>
        <CardDescription>Enter a topic to create a new quiz with AI.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-8">
        {!quiz && !isLoading && (
          <div className="flex w-full max-w-lg items-center space-x-2">
            <Input
              placeholder="e.g., JavaScript Arrays, World War II"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleGenerateQuiz()}
            />
            <Button onClick={handleGenerateQuiz} disabled={isLoading || !topic}>
              {isLoading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                'Generate Quiz'
              )}
            </Button>
          </div>
        )}

        {isLoading && (
            <div className="flex justify-center items-center py-10">
                <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                <p className="ml-4 text-muted-foreground">Generating your quiz...</p>
            </div>
        )}

        {quiz && !isLoading && (
            <div>
                <CardTitle className="font-headline mb-2">{quiz.title}</CardTitle>
                 {quiz.questions.map((q, qIndex) => (
                    <div key={qIndex} className="space-y-4 py-4 border-b last:border-b-0">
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
                    <Button onClick={handleSubmit} className="mt-6" disabled={Object.keys(answers).length !== quiz.questions.length}>Submit Quiz</Button>
                ) : (
                    <div className="mt-6 p-4 rounded-md bg-secondary flex items-center justify-between">
                        <div>
                            <h3 className="font-bold">Quiz Complete!</h3>
                            <p>Your score: {score} out of {quiz.questions.length}</p>
                        </div>
                        <Button onClick={handleReset} variant="outline">Create New Quiz</Button>
                    </div>
                )}
            </div>
        )}
      </CardContent>
    </Card>
  );
}
