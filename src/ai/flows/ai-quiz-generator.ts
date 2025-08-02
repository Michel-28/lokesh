'use server';

/**
 * @fileOverview AI-powered quiz generation.
 *
 * - generateQuiz - A function that generates a quiz for a given topic.
 * - QuizGeneratorInput - The input type for the generateQuiz function.
 * - QuizGeneratorOutput - The return type for the generateQuiz function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const QuizGeneratorInputSchema = z.object({
  topic: z.string().describe('The topic for which to generate a quiz.'),
});
export type QuizGeneratorInput = z.infer<typeof QuizGeneratorInputSchema>;

const QuizQuestionSchema = z.object({
    text: z.string().describe('The question text.'),
    options: z.array(z.string()).describe('A list of 4 possible answers.'),
    answer: z.string().describe('The correct answer.'),
});

const QuizGeneratorOutputSchema = z.object({
    title: z.string().describe('The title of the quiz.'),
    questions: z.array(QuizQuestionSchema).describe('A list of 5 to 10 quiz questions.'),
});
export type QuizGeneratorOutput = z.infer<typeof QuizGeneratorOutputSchema>;

export async function generateQuiz(input: QuizGeneratorInput): Promise<QuizGeneratorOutput> {
  return quizGeneratorFlow(input);
}

const quizGeneratorPrompt = ai.definePrompt({
  name: 'quizGeneratorPrompt',
  input: {schema: QuizGeneratorInputSchema},
  output: {schema: QuizGeneratorOutputSchema},
  prompt: `You are an expert quiz creator. Create a quiz with 5 to 10 questions for the following topic: {{{topic}}}.

  Each question must have 4 options and a single correct answer. The questions should cover a range of difficulty from easy to medium.
  Make sure the 'answer' field exactly matches one of the 'options'.
  `,
});

const quizGeneratorFlow = ai.defineFlow(
  {
    name: 'quizGeneratorFlow',
    inputSchema: QuizGeneratorInputSchema,
    outputSchema: QuizGeneratorOutputSchema,
  },
  async input => {
    const {output} = await quizGeneratorPrompt(input);
    return output!;
  }
);
