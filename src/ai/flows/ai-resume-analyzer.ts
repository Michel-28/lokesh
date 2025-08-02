'use server';

/**
 * @fileOverview An AI flow for analyzing a resume against a job role.
 *
 * - analyzeResume - A function that returns an analysis of a resume for a given job role.
 * - ResumeAnalysisInput - The input type for the analyzeResume function.
 * - ResumeAnalysisOutput - The return type for the analyzeResume function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ResumeAnalysisInputSchema = z.object({
  jobRole: z.string().describe('The target job role or title.'),
  resumeText: z.string().describe("The full text content of the user's resume."),
});
export type ResumeAnalysisInput = z.infer<typeof ResumeAnalysisInputSchema>;

const ResumeAnalysisOutputSchema = z.object({
  chanceOfSuccess: z
    .enum(['Low', 'Medium', 'High'])
    .describe(
      'An estimated chance of success (Low, Medium, or High) for getting the job with this resume.'
    ),
  feedback: z
    .string()
    .describe(
      'Detailed, constructive feedback and actionable suggestions for improving the resume to better match the job role. Provide this as a single string with paragraphs separated by newline characters.'
    ),
});
export type ResumeAnalysisOutput = z.infer<typeof ResumeAnalysisOutputSchema>;

export async function analyzeResume(input: ResumeAnalysisInput): Promise<ResumeAnalysisOutput> {
  return resumeAnalyzerFlow(input);
}

const resumeAnalyzerPrompt = ai.definePrompt({
  name: 'resumeAnalyzerPrompt',
  input: {schema: ResumeAnalysisInputSchema},
  output: {schema: ResumeAnalysisOutputSchema},
  prompt: `You are an expert career coach and resume reviewer. Analyze the following resume based on the specified job role.

Job Role: {{{jobRole}}}

Resume Text:
---
{{{resumeText}}}
---

1.  **Evaluate the resume's fit for the job role.** Based on the skills, experience, and keywords, determine if the candidate has a Low, Medium, or High chance of getting an interview.
2.  **Provide detailed, actionable feedback.** Give specific suggestions on what to add, remove, or rephrase to improve the resume. Focus on highlighting relevant skills, quantifying achievements, and tailoring the content to the job role. Structure the feedback into clear paragraphs.
`,
});

const resumeAnalyzerFlow = ai.defineFlow(
  {
    name: 'resumeAnalyzerFlow',
    inputSchema: ResumeAnalysisInputSchema,
    outputSchema: ResumeAnalysisOutputSchema,
  },
  async input => {
    const {output} = await resumeAnalyzerPrompt(input);
    return output!;
  }
);
