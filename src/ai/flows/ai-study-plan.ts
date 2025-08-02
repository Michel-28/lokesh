'use server';

/**
 * @fileOverview AI-powered study plan generation.
 *
 * - getStudyPlan - A function that generates a study plan for a given subject.
 * - StudyPlanInput - The input type for the getStudyPlan function.
 * - StudyPlanOutput - The return type for the getStudyPlan function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const StudyPlanInputSchema = z.object({
  subject: z.string().describe('The subject for which to generate a study plan.'),
  durationInDays: z.number().describe('The total duration of the study plan in days.'),
  hoursPerDay: z.number().describe('The number of hours the user can study per day.'),
});
export type StudyPlanInput = z.infer<typeof StudyPlanInputSchema>;

const StudyPlanOutputSchema = z.object({
  plan: z.array(
    z.object({
      day: z.number().describe('The day number in the study plan, starting from 1.'),
      topic: z.string().describe('The topic to be studied on this day.'),
      description: z.string().describe('A brief description of the topic.'),
      subtopics: z.array(z.string()).describe('A list of specific concepts or tasks for the day.'),
    })
  ).describe('A structured, day-by-day study plan.'),
});
export type StudyPlanOutput = z.infer<typeof StudyPlanOutputSchema>;

export async function getStudyPlan(input: StudyPlanInput): Promise<StudyPlanOutput> {
  return studyPlanFlow(input);
}

const studyPlanPrompt = ai.definePrompt({
  name: 'studyPlanPrompt',
  input: {schema: StudyPlanInputSchema},
  output: {schema: StudyPlanOutputSchema},
  prompt: `You are an expert academic advisor. Create a detailed, day-by-day study plan for the following subject: {{{subject}}}.

The user wants a plan that spans {{{durationInDays}}} days and they can study for {{{hoursPerDay}}} hours per day.

Break the subject down into a schedule where each day has a specific topic and a set of sub-topics or tasks that can reasonably be covered in the specified time.
For each day, provide a brief description of the topic. The number of days in the generated 'plan' array must exactly match the 'durationInDays' input.

The plan should be comprehensive and easy to follow for a beginner.
`,
});

const studyPlanFlow = ai.defineFlow(
  {
    name: 'studyPlanFlow',
    inputSchema: StudyPlanInputSchema,
    outputSchema: StudyPlanOutputSchema,
  },
  async input => {
    const {output} = await studyPlanPrompt(input);
    return output!;
  }
);
