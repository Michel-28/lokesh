'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Label } from '@/components/ui/label';
import { Loader2, Wand2, Lightbulb, BookCopy, HelpCircle, Eye } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useRouter } from 'next/navigation';

import { summarizeText, SummarizeTextOutput } from '@/ai/flows/ai-tutor';
import { explainConcept, ExplainConceptOutput } from '@/ai/flows/ai-tutor';
import { answerQuestion, AnswerQuestionOutput } from '@/ai/flows/ai-question-answering';


export function AiTutorClient() {
  const [activeTab, setActiveTab] = useState('explain');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  // State for "Explain"
  const [explainInput, setExplainInput] = useState('');
  const [explainOutput, setExplainOutput] = useState<ExplainConceptOutput | null>(null);

  // State for "Summarize"
  const [summarizeInput, setSummarizeInput] = useState('');
  const [summaryFormat, setSummaryFormat] = useState<'paragraphs' | 'bullet-points'>('paragraphs');
  const [summarizeOutput, setSummarizeOutput] = useState<SummarizeTextOutput | null>(null);

  // State for "Ask"
  const [askInput, setAskInput] = useState('');
  const [askOutput, setAskOutput] = useState<AnswerQuestionOutput | null>(null);
  
  // State for "Visualize"
  const [visualizeInput, setVisualizeInput] = useState('');

  const handleExplain = async () => {
    if (!explainInput) return;
    setIsLoading(true);
    setExplainOutput(null);
    try {
      const result = await explainConcept({ concept: explainInput });
      setExplainOutput(result);
    } catch (error) {
      console.error(error);
    }
    setIsLoading(false);
  };
  
  const handleSummarize = async () => {
    if (!summarizeInput) return;
    setIsLoading(true);
    setSummarizeOutput(null);
    try {
      const result = await summarizeText({ text: summarizeInput, format: summaryFormat });
      setSummarizeOutput(result);
    } catch (error) {
      console.error(error);
    }
    setIsLoading(false);
  };
  
  const handleAsk = async () => {
    if (!askInput) return;
    setIsLoading(true);
    setAskOutput(null);
    try {
      // Re-using the question answering flow
      const result = await answerQuestion({ question: askInput });
      setAskOutput(result);
    } catch (error) {
      console.error(error);
    }
    setIsLoading(false);
  };
  
  const handleVisualize = () => {
      if (!visualizeInput) return;
      router.push(`/resources?topic=${encodeURIComponent(visualizeInput)}`);
  };

  const renderResult = (title: string, content: string | null) => (
    <Card className="mt-6">
        <CardHeader>
            <CardTitle className="text-lg font-headline">{title}</CardTitle>
        </CardHeader>
        <CardContent>
             {isLoading ? (
                 <div className="flex items-center text-muted-foreground">
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    <p>Generating...</p>
                </div>
            ) : content ? (
                <div className="prose prose-sm dark:prose-invert max-w-none">
                    {content.split('\n').map((p, i) => <p key={i}>{p}</p>)}
                </div>
            ) : (
                 <p className="text-sm text-muted-foreground">Your result will appear here.</p>
            )}
        </CardContent>
    </Card>
  );

  return (
    <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
      <TabsList className="grid w-full grid-cols-4">
        <TabsTrigger value="explain"><Lightbulb className="mr-2"/>Explain Concept</TabsTrigger>
        <TabsTrigger value="summarize"><BookCopy className="mr-2"/>Summarize Text</TabsTrigger>
        <TabsTrigger value="ask"><HelpCircle className="mr-2"/>Ask a Question</TabsTrigger>
        <TabsTrigger value="visualize"><Eye className="mr-2"/>Visualize Topic</TabsTrigger>
      </TabsList>
      
      <TabsContent value="explain">
        <Card>
          <CardHeader>
            <CardTitle>Explain a Concept</CardTitle>
            <CardDescription>Get a detailed, teacher-like explanation of any topic.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input 
                placeholder="e.g., Photosynthesis, The Pythagorean Theorem"
                value={explainInput}
                onChange={e => setExplainInput(e.target.value)}
                disabled={isLoading}
            />
            <Button onClick={handleExplain} disabled={isLoading || !explainInput}>
                {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
                Explain
            </Button>
          </CardContent>
        </Card>
        {renderResult("Explanation", explainOutput?.explanation || null)}
      </TabsContent>
      
      <TabsContent value="summarize">
        <Card>
          <CardHeader>
            <CardTitle>Summarize Text</CardTitle>
            <CardDescription>Paste in any text to get a concise summary.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Textarea
                placeholder="Paste your text here..."
                className="min-h-[200px]"
                value={summarizeInput}
                onChange={e => setSummarizeInput(e.target.value)}
                disabled={isLoading}
            />
            <div className="flex items-center space-x-4">
                <Select value={summaryFormat} onValueChange={(v) => setSummaryFormat(v as any)} disabled={isLoading}>
                    <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder="Format" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="paragraphs">Paragraphs</SelectItem>
                        <SelectItem value="bullet-points">Bullet Points</SelectItem>
                    </SelectContent>
                </Select>
                <Button onClick={handleSummarize} disabled={isLoading || !summarizeInput}>
                     {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
                    Summarize
                </Button>
            </div>
          </CardContent>
        </Card>
         {renderResult("Summary", summarizeOutput?.summary || null)}
      </TabsContent>
      
      <TabsContent value="ask">
        <Card>
          <CardHeader>
            <CardTitle>Ask a Question</CardTitle>
            <CardDescription>Get a quick, clear answer to any academic question.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
             <Input 
                placeholder="e.g., What is the capital of Mongolia?"
                value={askInput}
                onChange={e => setAskInput(e.target.value)}
                disabled={isLoading}
            />
            <Button onClick={handleAsk} disabled={isLoading || !askInput}>
                {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
                Get Answer
            </Button>
          </CardContent>
        </Card>
        {renderResult("Answer", askOutput?.answer || null)}
      </TabsContent>

      <TabsContent value="visualize">
        <Card>
          <CardHeader>
            <CardTitle>Visualize a Topic</CardTitle>
            <CardDescription>Find videos and other visual resources to help you understand a topic.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input 
                placeholder="e.g., The Solar System, Human Anatomy"
                value={visualizeInput}
                onChange={e => setVisualizeInput(e.target.value)}
            />
            <Button onClick={handleVisualize} disabled={!visualizeInput}>
                <Eye className="mr-2 h-4 w-4" />
                Find Visual Resources
            </Button>
            <p className="text-sm text-muted-foreground">
                This will take you to the Study Resources page to find relevant videos and e-books.
            </p>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  );
}
