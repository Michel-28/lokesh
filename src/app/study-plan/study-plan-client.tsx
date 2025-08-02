'use client';

import { useState } from 'react';
import { getStudyPlan, StudyPlanOutput } from '@/ai/flows/ai-study-plan';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Checkbox } from '@/components/ui/checkbox';
import { Progress } from '@/components/ui/progress';
import { Loader2, BookOpen, CalendarDays } from 'lucide-react';

type PlanItem = StudyPlanOutput['plan'][0] & {
  completedSubtopics: boolean[];
};

export function StudyPlanClient() {
  const [subject, setSubject] = useState('');
  const [plan, setPlan] = useState<PlanItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleGeneratePlan = async () => {
    if (!subject) return;
    setIsLoading(true);
    setPlan([]);
    setProgress(0);
    try {
      const result = await getStudyPlan({ subject });
      const initializedPlan = result.plan.map(p => ({
        ...p,
        completedSubtopics: Array(p.subtopics.length).fill(false),
      }));
      setPlan(initializedPlan);
    } catch (error) {
      console.error(error);
      // Handle error display to user
    }
    setIsLoading(false);
  };

  const updateProgress = (newPlan: PlanItem[]) => {
    const totalSubtopics = newPlan.reduce((acc, item) => acc + item.subtopics.length, 0);
    if (totalSubtopics === 0) {
        setProgress(0);
        return;
    }
    const completedSubtopics = newPlan.reduce((acc, item) => {
        return acc + item.completedSubtopics.filter(Boolean).length;
    }, 0);
    setProgress((completedSubtopics / totalSubtopics) * 100);
  };

  const handleSubtopicToggle = (planIndex: number, subtopicIndex: number) => {
    const newPlan = [...plan];
    newPlan[planIndex].completedSubtopics[subtopicIndex] = !newPlan[planIndex].completedSubtopics[subtopicIndex];
    setPlan(newPlan);
    updateProgress(newPlan);
  };
  
  const handleGetMaterials = (topic: string) => {
    const query = encodeURIComponent(`study materials for ${topic}`);
    window.open(`https://www.google.com/search?q=${query}`, '_blank');
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Generate Your Study Plan</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex w-full max-w-lg items-center space-x-2">
            <Input
              placeholder="e.g., Quantum Physics, React Hooks"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleGeneratePlan()}
            />
            <Button onClick={handleGeneratePlan} disabled={isLoading || !subject}>
              {isLoading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                'Generate Plan'
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      {plan.length > 0 && (
        <div className="space-y-4">
          <div className="space-y-2">
            <h2 className="text-2xl font-bold tracking-tight font-headline">Your Study Plan for "{subject}"</h2>
            <div className="flex items-center gap-4">
                <Progress value={progress} className="w-[60%]" />
                <span className="text-sm font-medium text-muted-foreground">{Math.round(progress)}% Complete</span>
            </div>
          </div>
          <Accordion type="multiple" defaultValue={plan.map((_,i) => `item-${i}`)} className="w-full">
            {plan.map((item, planIndex) => (
              <AccordionItem value={`item-${planIndex}`} key={planIndex}>
                <AccordionTrigger>
                    <div className="flex justify-between w-full pr-4 items-center">
                        <span className='flex items-center gap-2'><CalendarDays className="h-5 w-5 text-muted-foreground" /> Day {item.day}: {item.topic}</span>
                    </div>
                </AccordionTrigger>
                <AccordionContent>
                  <p className="text-muted-foreground mb-4">{item.description}</p>
                  <div className="space-y-3">
                    {item.subtopics.map((subtopic, subtopicIndex) => (
                      <div key={subtopicIndex} className="flex items-center space-x-3">
                        <Checkbox
                          id={`subtopic-${planIndex}-${subtopicIndex}`}
                          checked={item.completedSubtopics[subtopicIndex]}
                          onCheckedChange={() => handleSubtopicToggle(planIndex, subtopicIndex)}
                        />
                        <label
                          htmlFor={`subtopic-${planIndex}-${subtopicIndex}`}
                          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        >
                          {subtopic}
                        </label>
                      </div>
                    ))}
                  </div>
                  <Button variant="outline" size="sm" className="mt-4" onClick={() => handleGetMaterials(item.topic)}>
                      <BookOpen className="mr-2 h-4 w-4" />
                      Find Study Materials
                  </Button>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      )}

      {isLoading && (
        <div className="flex justify-center items-center py-10">
            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      )}
    </div>
  );
}
