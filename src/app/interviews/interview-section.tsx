'use client';

import { useState } from 'react';
import { getInterviewFeedback } from '@/ai/flows/ai-interview-feedback';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, Sparkles, Video } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import Link from 'next/link';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

const interviewQuestions = [
  {
    type: 'HR',
    value: 'Tell me about yourself.',
  },
  {
    type: 'HR',
    value: 'What are your biggest weaknesses?',
  },
  {
    type: 'Technical',
    value: 'What is a closure in JavaScript?',
  },
];

const subjectQuestions = [
    {
        type: 'Computer Science',
        value: 'Explain the difference between a list and a tuple in Python.',
    },
    {
        type: 'Computer Science',
        value: 'What is the time complexity of a binary search algorithm?',
    },
    {
        type: 'Web Development',
        value: 'Describe the box model in CSS.',
    },
    {
        type: 'Web Development',
        value: 'What are React Hooks?',
    }
];

export function InterviewSection() {
  const [answer, setAnswer] = useState('');
  const [feedback, setFeedback] = useState('');
  const [currentQuestion, setCurrentQuestion] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  async function handleGetFeedback(question: string) {
    if (!answer) return;
    setIsLoading(true);
    setFeedback('');
    setCurrentQuestion(question);
    try {
      const result = await getInterviewFeedback({ question, answer });
      setFeedback(result.feedback);
    } catch (error) {
      console.error(error);
      setFeedback('Sorry, I was unable to provide feedback at this time.');
    }
    setIsLoading(false);
  }

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <div>
        <Alert className="mb-8">
            <Video className="h-4 w-4" />
            <AlertTitle>Try the new Video Mock Interview!</AlertTitle>
            <AlertDescription>
                Practice your interview skills with live video and audio feedback.
                <Button asChild variant="link" className="p-0 h-auto ml-1">
                    <Link href="/interviews/practice">Go to Practice Session</Link>
                </Button>
            </AlertDescription>
        </Alert>

        <h2 className="text-xl font-semibold mb-4 font-headline">Interview Questions</h2>
        <Accordion type="single" collapsible className="w-full">
          {interviewQuestions.map((q, index) => (
            <AccordionItem value={`item-${index}`} key={index}>
              <AccordionTrigger>{q.value}</AccordionTrigger>
              <AccordionContent>
                <div className="space-y-4">
                  <p className="text-sm text-muted-foreground">Category: {q.type}</p>
                  <Textarea
                    placeholder="Type your answer here..."
                    className="min-h-[150px]"
                    onChange={(e) => setAnswer(e.target.value)}
                  />
                  <Button onClick={() => handleGetFeedback(q.value)} disabled={isLoading}>
                    {isLoading && currentQuestion === q.value ? (
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    ) : (
                      <Sparkles className="mr-2 h-4 w-4" />
                    )}
                    Get Feedback
                  </Button>
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
        
        <Separator className="my-8" />

        <h2 className="text-xl font-semibold mb-4 font-headline">Subject-based Questions</h2>
        <Accordion type="single" collapsible className="w-full">
          {subjectQuestions.map((q, index) => (
            <AccordionItem value={`subject-item-${index}`} key={index}>
              <AccordionTrigger>{q.value}</AccordionTrigger>
              <AccordionContent>
                <div className="space-y-4">
                    <p className="text-sm text-muted-foreground">Category: {q.type}</p>
                  <Textarea
                    placeholder="Type your answer here..."
                    className="min-h-[150px]"
                    onChange={(e) => setAnswer(e.target.value)}
                  />
                  <Button onClick={() => handleGetFeedback(q.value)} disabled={isLoading}>
                    {isLoading && currentQuestion === q.value ? (
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    ) : (
                      <Sparkles className="mr-2 h-4 w-4" />
                    )}
                    Get Feedback
                  </Button>
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
      <div>
        <h2 className="text-xl font-semibold mb-4 font-headline">AI Feedback</h2>
        <Card className="min-h-[400px]">
          <CardHeader>
            <CardTitle className="text-base">Your Feedback</CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading && <p className="text-sm text-muted-foreground">Generating feedback...</p>}
            {feedback && (
              <div className="prose prose-sm dark:prose-invert max-w-none">
                {feedback.split('\n').map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            )}
            {!isLoading && !feedback && (
              <p className="text-sm text-muted-foreground">Your feedback will appear here.</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
