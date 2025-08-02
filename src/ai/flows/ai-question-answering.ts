'use server';

/**
 * @fileOverview AI-powered question answering flow for academic queries.
 *
 * - answerQuestion - A function that takes a question as input and returns an AI-generated answer.
 * - AnswerQuestionInput - The input type for the answerQuestion function.
 * - AnswerQuestionOutput - The return type for the answerQuestion function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnswerQuestionInputSchema = z.object({
  question: z.string().describe('The academic question to be answered.'),
  isTeacherMode: z.boolean().describe('Whether to provide a detailed, teacher-like explanation.'),
});
export type AnswerQuestionInput = z.infer<typeof AnswerQuestionInputSchema>;

const AnswerQuestionOutputSchema = z.object({
  answer: z.string().describe('The AI-generated answer to the question.'),
});
export type AnswerQuestionOutput = z.infer<typeof AnswerQuestionOutputSchema>;

export async function answerQuestion(input: AnswerQuestionInput): Promise<AnswerQuestionOutput> {
  return answerQuestionFlow(input);
}

const answerQuestionPrompt = ai.definePrompt({
  name: 'answerQuestionPrompt',
  input: {schema: AnswerQuestionInputSchema},
  output: {schema: AnswerQuestionOutputSchema},
  prompt: `
  {{#if isTeacherMode}}
  You are an expert teacher explaining a concept to a student who is a beginner. Provide a detailed, step-by-step explanation for the following question. Use analogies and simple terms where possible.
  {{else}}
  You are an AI chatbot designed to answer academic questions. Provide a clear and concise answer to the following question.
  {{/if}}
  
  Question: {{{question}}}`,
});

const answerQuestionFlow = ai.defineFlow(
  {
    name: 'answerQuestionFlow',
    inputSchema: AnswerQuestionInputSchema,
    outputSchema: AnswerQuestionOutputSchema,
  },
  async input => {
    const {output} = await answerQuestionPrompt(input);
    return output!;
  }
);
