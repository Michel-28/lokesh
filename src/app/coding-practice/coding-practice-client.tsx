'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, Wand2, Bot, Code, CheckCircle, XCircle } from 'lucide-react';
import {
  getCodingPracticeChallenge,
  CodingPracticeChallenge,
  evaluateCode,
  CodeEvaluationOutput,
} from '@/ai/flows/ai-coding-practice';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';

const languages = ['JavaScript', 'Python', 'Java', 'C++', 'Go'];
const difficulties = ['Beginner', 'Intermediate', 'Advanced'];

export function CodingPracticeClient() {
  const [language, setLanguage] = useState<string>('');
  const [difficulty, setDifficulty] = useState<string>('Beginner');
  const [challenge, setChallenge] = useState<CodingPracticeChallenge | null>(null);
  const [userCode, setUserCode] = useState('');
  const [evaluation, setEvaluation] = useState<CodeEvaluationOutput | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isEvaluating, setIsEvaluating] = useState(false);

  const handleGenerateChallenge = async () => {
    if (!language || !difficulty) return;
    setIsGenerating(true);
    setChallenge(null);
    setUserCode('');
    setEvaluation(null);
    try {
      const result = await getCodingPracticeChallenge({ language, difficulty });
      setChallenge(result);
      setUserCode(result.boilerplate);
    } catch (error) {
      console.error('Failed to generate challenge:', error);
    }
    setIsGenerating(false);
  };

  const handleEvaluateCode = async () => {
    if (!challenge || !userCode) return;
    setIsEvaluating(true);
    setEvaluation(null);
    try {
      const result = await evaluateCode({
        language,
        question: challenge.question,
        code: userCode,
      });
      setEvaluation(result);
    } catch (error) {
      console.error('Failed to evaluate code:', error);
    }
    setIsEvaluating(false);
  };
  
  const handleReset = () => {
    setLanguage('');
    setDifficulty('Beginner');
    setChallenge(null);
    setUserCode('');
    setEvaluation(null);
  }

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">New Challenge</CardTitle>
          <CardDescription>Select a language and difficulty to start.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="language-select">Language</Label>
              <Select value={language} onValueChange={setLanguage} disabled={isGenerating || !!challenge}>
                <SelectTrigger id="language-select">
                  <SelectValue placeholder="Select language" />
                </SelectTrigger>
                <SelectContent>
                  {languages.map((lang) => (
                    <SelectItem key={lang} value={lang}>
                      {lang}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="difficulty-select">Difficulty</Label>
              <Select value={difficulty} onValueChange={setDifficulty} disabled={isGenerating || !!challenge}>
                <SelectTrigger id="difficulty-select">
                  <SelectValue placeholder="Select difficulty" />
                </SelectTrigger>
                <SelectContent>
                  {difficulties.map((diff) => (
                    <SelectItem key={diff} value={diff}>
                      {diff}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          {!challenge && (
            <Button onClick={handleGenerateChallenge} disabled={isGenerating || !language}>
              {isGenerating ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
              Generate Challenge
            </Button>
          )}

          {isGenerating && (
            <div className="flex items-center text-muted-foreground">
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              <p>Generating your challenge...</p>
            </div>
          )}
        </CardContent>
        {challenge && (
          <>
            <Separator />
            <CardHeader>
              <CardTitle className="font-headline text-xl">{challenge.title}</CardTitle>
              <CardDescription>{challenge.question}</CardDescription>
            </CardHeader>
            <CardContent>
              <Label htmlFor="code-editor" className="sr-only">
                Code Editor
              </Label>
              <Textarea
                id="code-editor"
                placeholder="Write your code here..."
                className="min-h-[300px] font-mono text-sm"
                value={userCode}
                onChange={(e) => setUserCode(e.target.value)}
                disabled={isEvaluating}
              />
            </CardContent>
            <CardFooter className='flex-col items-start gap-4'>
                 <Button onClick={handleEvaluateCode} disabled={isEvaluating || !userCode}>
                    {isEvaluating ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Bot className="mr-2 h-4 w-4" />}
                    Evaluate Code
                </Button>
                <Button onClick={handleReset} variant="outline">
                    Start New Challenge
                </Button>
            </CardFooter>
          </>
        )}
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="font-headline">AI Evaluation</CardTitle>
          <CardDescription>Your code evaluation will appear here.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {isEvaluating && (
            <div className="flex items-center text-muted-foreground">
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              <p>Evaluating your code...</p>
            </div>
          )}

          {evaluation ? (
            <div className="space-y-6">
              <div>
                <h3 className="font-semibold mb-2">Result</h3>
                <div className={cn("flex items-center gap-2 rounded-md p-3", evaluation.isCorrect ? 'bg-green-100 dark:bg-green-900/30' : 'bg-red-100 dark:bg-red-900/30')}>
                    {evaluation.isCorrect ? <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400"/> : <XCircle className="h-5 w-5 text-red-600 dark:text-red-400" />}
                    <div>
                        <p className={cn("font-semibold", evaluation.isCorrect ? 'text-green-800 dark:text-green-300' : 'text-red-800 dark:text-red-300')}>
                            {evaluation.isCorrect ? 'Correct' : 'Incorrect'}
                        </p>
                        <p className={cn("text-sm", evaluation.isCorrect ? 'text-green-700 dark:text-green-400' : 'text-red-700 dark:text-red-400')}>
                            {evaluation.explanation}
                        </p>
                    </div>
                </div>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Simulated Output</h3>
                <pre className="p-4 bg-gray-900 text-white rounded-md text-sm font-mono overflow-x-auto">
                  <code>{evaluation.output}</code>
                </pre>
              </div>
            </div>
          ) : (
            !isEvaluating && (
                <div className="flex flex-col items-center justify-center h-full text-muted-foreground text-center p-8">
                    <Code className="h-12 w-12 mb-4" />
                    <p>Your results will be displayed here once you submit your code for evaluation.</p>
                </div>
            )
          )}
        </CardContent>
      </Card>
    </div>
  );
}
