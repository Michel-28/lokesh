'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { getStudyPlan, StudyPlanOutput } from '@/ai/flows/ai-study-plan';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Checkbox } from '@/components/ui/checkbox';
import { Progress } from '@/components/ui/progress';
import { Loader2, BookOpen, CalendarDays } from 'lucide-react';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';

type PlanItem = StudyPlanOutput['plan'][0] & {
  completedSubtopics: boolean[];
};

type StoredStudyPlan = {
  subject: string;
  plan: PlanItem[];
}

export function StudyPlanClient() {
  const [subject, setSubject] = useState('');
  const [durationInDays, setDurationInDays] = useState(14);
  const [hoursPerDay, setHoursPerDay] = useState('2');
  const [plan, setPlan] = useState<PlanItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const router = useRouter();

  useEffect(() => {
    try {
      const storedData = localStorage.getItem('studyPlan');
      if (storedData) {
        const { subject: storedSubject, plan: storedPlan }: StoredStudyPlan = JSON.parse(storedData);
        setSubject(storedSubject);
        setPlan(storedPlan);
        updateProgress(storedPlan);
      }
    } catch (error) {
        console.error("Failed to parse study plan from localStorage", error);
        localStorage.removeItem('studyPlan');
    }
  }, []);

  const storePlan = (subject: string, plan: PlanItem[]) => {
      try {
        const data: StoredStudyPlan = { subject, plan };
        localStorage.setItem('studyPlan', JSON.stringify(data));
      } catch (error) {
        console.error("Failed to save study plan to localStorage", error);
      }
  }

  const handleGeneratePlan = async () => {
    const dailyHours = parseFloat(hoursPerDay);
    if (!subject || !durationInDays || isNaN(dailyHours) || dailyHours <= 0) {
        // You might want to add some user-facing validation feedback here
        return;
    };
    setIsLoading(true);
    setPlan([]);
    setProgress(0);
    try {
      const result = await getStudyPlan({ subject, durationInDays, hoursPerDay: dailyHours });
      const initializedPlan = result.plan.map(p => ({
        ...p,
        completedSubtopics: Array(p.subtopics.length).fill(false),
      }));
      setPlan(initializedPlan);
      storePlan(subject, initializedPlan);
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
        return acc + (item.completedSubtopics?.filter(Boolean).length || 0);
    }, 0);
    setProgress((completedSubtopics / totalSubtopics) * 100);
  };

  const handleSubtopicToggle = (planIndex: number, subtopicIndex: number) => {
    const newPlan = [...plan];
    newPlan[planIndex].completedSubtopics[subtopicIndex] = !newPlan[planIndex].completedSubtopics[subtopicIndex];
    setPlan(newPlan);
    updateProgress(newPlan);
    storePlan(subject, newPlan);
  };
  
  const handleGetMaterials = (topic: string) => {
    router.push(`/resources?topic=${encodeURIComponent(topic)}`);
  };
  
  const handleResetPlan = () => {
    setSubject('');
    setPlan([]);
    setProgress(0);
    try {
      localStorage.removeItem('studyPlan');
    } catch (error) {
       console.error("Failed to remove study plan from localStorage", error);
    }
  }

  return (
    <div className="space-y-6">
      {!plan.length && !isLoading && (
        <Card>
            <CardHeader>
            <CardTitle className="font-headline">Generate Your Study Plan</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="subject">Subject</Label>
                    <Input
                        id="subject"
                        placeholder="e.g., Quantum Physics, React Hooks"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                    />
                </div>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                    <div className="space-y-2">
                        <Label htmlFor="duration">Duration: {durationInDays} day{durationInDays > 1 ? 's' : ''}</Label>
                         <Slider
                            id="duration"
                            min={1}
                            max={60}
                            step={1}
                            value={[durationInDays]}
                            onValueChange={(value) => setDurationInDays(value[0])}
                         />
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="hoursPerDay">Hours per Day</Label>
                        <Input
                            id="hoursPerDay"
                            type="number"
                            placeholder="e.g., 2"
                            value={hoursPerDay}
                            onChange={(e) => setHoursPerDay(e.target.value)}
                            min="1"
                        />
                    </div>
                </div>

                <Button onClick={handleGeneratePlan} disabled={isLoading || !subject || !hoursPerDay}>
                {isLoading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                    'Generate Plan'
                )}
                </Button>
            </CardContent>
        </Card>
      )}

      {plan.length > 0 && (
        <div className="space-y-4">
          <div className="space-y-2">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold tracking-tight font-headline">Your Study Plan for "{subject}"</h2>
                <Button onClick={handleResetPlan} variant="outline">Start New Plan</Button>
            </div>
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
                          checked={item.completedSubtopics?.[subtopicIndex] || false}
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
            <p className="ml-4 text-muted-foreground">Generating your plan...</p>
        </div>
      )}
    </div>
  );
}
