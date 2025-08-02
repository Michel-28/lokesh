'use server';

/**
 * @fileOverview AI-powered feedback on mock interview answers.
 *
 * - getInterviewFeedback - A function that provides feedback on interview answers.
 * - InterviewFeedbackInput - The input type for the getInterviewFeedback function.
 * - InterviewFeedbackOutput - The return type for the getInterviewFeedback function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const InterviewFeedbackInputSchema = z.object({
  question: z.string().describe('The interview question asked.'),
  answer: z.string().describe('The student\'s answer to the question.'),
});

export type InterviewFeedbackInput = z.infer<typeof InterviewFeedbackInputSchema>;

const InterviewFeedbackOutputSchema = z.object({
  feedback: z.string().describe('AI-powered feedback on the answer.'),
});

export type InterviewFeedbackOutput = z.infer<typeof InterviewFeedbackOutputSchema>;

export async function getInterviewFeedback(input: InterviewFeedbackInput): Promise<InterviewFeedbackOutput> {
  return interviewFeedbackFlow(input);
}

const interviewFeedbackPrompt = ai.definePrompt({
  name: 'interviewFeedbackPrompt',
  input: {schema: InterviewFeedbackInputSchema},
  output: {schema: InterviewFeedbackOutputSchema},
  prompt: `You are an AI interview coach providing feedback to students on their mock interview answers.

  Question: {{{question}}}
  Answer: {{{answer}}}

  Provide constructive feedback, focusing on clarity, conciseness, and relevance. Suggest improvements and areas for further development.
  Please give a detailed response.
  `,
});

const interviewFeedbackFlow = ai.defineFlow(
  {
    name: 'interviewFeedbackFlow',
    inputSchema: InterviewFeedbackInputSchema,
    outputSchema: InterviewFeedbackOutputSchema,
  },
  async input => {
    const {output} = await interviewFeedbackPrompt(input);
    return output!;
  }
);
