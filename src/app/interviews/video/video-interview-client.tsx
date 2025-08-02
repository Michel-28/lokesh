'use client';

import { useState, useRef, useEffect } from 'react';
import { getInterviewFeedback } from '@/ai/flows/ai-interview-feedback';
import { textToSpeech } from '@/ai/flows/ai-tts';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, Sparkles, Headphones, Video, AlertTriangle } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

const interviewQuestions = [
  'Tell me about yourself.',
  'What are your biggest weaknesses?',
  'What is a closure in JavaScript?',
  'Explain the difference between a list and a tuple in Python.',
  'What is the time complexity of a binary search algorithm?',
  'Describe the box model in CSS.',
  'What are React Hooks?',
];

export function VideoInterviewClient() {
  const [selectedQuestion, setSelectedQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [feedback, setFeedback] = useState('');
  const [audioFeedback, setAudioFeedback] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const { toast } = useToast();

   useEffect(() => {
    const getCameraPermission = async () => {
      if (!navigator.mediaDevices?.getUserMedia) {
        setHasCameraPermission(false);
        toast({
          variant: 'destructive',
          title: 'Unsupported Browser',
          description: 'Your browser does not support video features.',
        });
        return;
      }
      
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        setHasCameraPermission(true);

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (error) {
        console.error('Error accessing camera:', error);
        setHasCameraPermission(false);
        toast({
          variant: 'destructive',
          title: 'Camera Access Denied',
          description: 'Please enable camera permissions in your browser settings to use this feature.',
        });
      }
    };

    getCameraPermission();

    return () => {
      if (videoRef.current && videoRef.current.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [toast]);


  const handleGetFeedback = async () => {
    if (!answer || !selectedQuestion) return;
    setIsLoading(true);
    setFeedback('');
    setAudioFeedback(null);

    try {
      // Get text feedback
      const feedbackResult = await getInterviewFeedback({ question: selectedQuestion, answer });
      setFeedback(feedbackResult.feedback);

      // Get audio feedback
      const audioResult = await textToSpeech(feedbackResult.feedback);
      setAudioFeedback(audioResult);

    } catch (error) {
      console.error(error);
      setFeedback('Sorry, I was unable to provide feedback at this time.');
       toast({
            variant: 'destructive',
            title: 'Feedback Error',
            description: 'There was an error generating feedback. Please try again.',
        });
    }
    setIsLoading(false);
  };
  
    useEffect(() => {
        if (audioRef.current && audioFeedback) {
            audioRef.current.play().catch(e => console.error("Audio playback failed", e));
        }
    }, [audioFeedback]);


  return (
    <div className="grid gap-8 md:grid-cols-2">
      <div className="space-y-4">
        <Card>
          <CardContent className="p-4">
            <div className="relative aspect-video bg-muted rounded-md flex items-center justify-center overflow-hidden">
              <video
                ref={videoRef}
                className="w-full h-full object-cover"
                autoPlay
                muted
                playsInline
              />
              {hasCameraPermission === false && (
                <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center text-center p-4">
                  <AlertTriangle className="h-10 w-10 text-yellow-400 mb-4" />
                  <p className="text-white font-semibold">
                    Camera Access Required
                  </p>
                  <p className="text-sm text-yellow-200">
                    Please enable camera permissions in your browser settings to
                    use this feature.
                  </p>
                </div>
              )}
              {hasCameraPermission === null && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                </div>
              )}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Select a Question</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Select
              onValueChange={setSelectedQuestion}
              value={selectedQuestion}
              disabled={isLoading}
            >
              <SelectTrigger>
                <SelectValue placeholder="Choose an interview question" />
              </SelectTrigger>
              <SelectContent>
                {interviewQuestions.map((q, i) => (
                  <SelectItem key={i} value={q}>
                    {q}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Textarea
              placeholder="Type your answer here... (Voice input coming soon!)"
              className="min-h-[100px]"
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              disabled={isLoading || !selectedQuestion}
            />
            <Button onClick={handleGetFeedback} disabled={isLoading || !answer}>
              {isLoading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Sparkles className="mr-2 h-4 w-4" />
              )}
              Get Feedback
            </Button>
          </CardContent>
        </Card>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">AI Feedback</CardTitle>
          <CardDescription>
            Listen to the AI's feedback on your performance.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading && (
            <div className="flex items-center text-muted-foreground">
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              <p>Generating feedback...</p>
            </div>
          )}
          {feedback && (
            <div className="prose prose-sm dark:prose-invert max-w-none">
              {audioFeedback && (
                <audio
                  ref={audioRef}
                  src={audioFeedback}
                  controls
                  className="w-full mb-4"
                />
              )}
              {feedback.split('\n').map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          )}
          {!isLoading && !feedback && (
            <div className="flex flex-col items-center justify-center h-full text-muted-foreground text-center p-8">
              <Headphones className="h-12 w-12 mb-4" />
              <p>Your feedback will appear here after you submit an answer.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
