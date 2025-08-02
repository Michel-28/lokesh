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
});
export type StudyPlanInput = z.infer<typeof StudyPlanInputSchema>;

const StudyPlanOutputSchema = z.object({
  plan: z.array(
    z.object({
      topic: z.string().describe('The main topic or module title.'),
      description: z.string().describe('A brief description of the topic.'),
      duration: z.string().describe('Estimated time to learn this topic, e.g., "2 hours", "3 days".'),
      subtopics: z.array(z.string()).describe('A list of sub-topics or specific concepts to cover.'),
    })
  ).describe('A structured list of topics for the study plan.'),
});
export type StudyPlanOutput = z.infer<typeof StudyPlanOutputSchema>;

export async function getStudyPlan(input: StudyPlanInput): Promise<StudyPlanOutput> {
  return studyPlanFlow(input);
}

const studyPlanPrompt = ai.definePrompt({
  name: 'studyPlanPrompt',
  input: {schema: StudyPlanInputSchema},
  output: {schema: StudyPlanOutputSchema},
  prompt: `You are an expert academic advisor. Create a detailed, structured study plan for the following subject: {{{subject}}}.

  Break the subject down into logical topics or modules. For each topic, provide a brief description, an estimated duration, and a list of key sub-topics to cover.
  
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
