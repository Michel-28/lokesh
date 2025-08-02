'use server';

/**
 * @fileOverview AI-powered coding practice flow.
 *
 * - getCodingPracticeChallenge - A function that generates a coding challenge and evaluates the user's solution.
 * - CodingPracticeInput - The input type for the getCodingPracticeChallenge function.
 * - CodingPracticeChallenge - The return type for the getCodingPracticeChallenge function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CodingPracticeInputSchema = z.object({
  language: z.string().describe('The programming language for the challenge.'),
  difficulty: z.enum(['Beginner', 'Intermediate', 'Advanced']).describe('The difficulty of the challenge'),
});
export type CodingPracticeInput = z.infer<typeof CodingPracticeInputSchema>;

const CodingPracticeChallengeSchema = z.object({
  title: z.string().describe('A short, descriptive title for the challenge.'),
  question: z.string().describe('The programming challenge question or problem statement.'),
  boilerplate: z.string().describe('Boilerplate code for the user to start with.'),
});
export type CodingPracticeChallenge = z.infer<typeof CodingPracticeChallengeSchema>;

export async function getCodingPracticeChallenge(input: CodingPracticeInput): Promise<CodingPracticeChallenge> {
  return codingChallengeGeneratorFlow(input);
}

const codingChallengeGeneratorFlow = ai.defineFlow(
  {
    name: 'codingChallengeGeneratorFlow',
    inputSchema: CodingPracticeInputSchema,
    outputSchema: CodingPracticeChallengeSchema,
  },
  async (input) => {
    const { output } = await ai.generate({
      prompt: `You are a programming instructor. Generate a coding challenge for the following language and difficulty.

Language: ${input.language}
Difficulty: ${input.difficulty}

Provide a title, a clear problem statement, and some boilerplate code to help the user get started.

- If the difficulty is 'Beginner', generate a very simple challenge suitable for an absolute beginner. The challenges must follow a structured, topic-by-topic curriculum, starting with a "Hello, World!" type of problem. After that, subsequent challenges should cover topics like variables, data types, basic operators, and then simple control flow like loops and conditionals. Make the first challenge extremely simple.
- If the difficulty is 'Intermediate' or 'Advanced', the question should be a classic computer science problem appropriate for the specified language and difficulty level.

Do not include the solution in the boilerplate code, but you can include function/method stubs.
`,
      output: {
        schema: CodingPracticeChallengeSchema,
      },
    });
    return output!;
  }
);


const CodeEvaluationInputSchema = z.object({
    language: z.string().describe('The programming language of the code.'),
    question: z.string().describe('The original question or problem statement.'),
    code: z.string().describe('The user\'s code solution.'),
});
export type CodeEvaluationInput = z.infer<typeof CodeEvaluationInputSchema>;

const CodeEvaluationOutputSchema = z.object({
    isCorrect: z.boolean().describe('Whether the user\'s code correctly solves the problem. True for correct, false for wrong.'),
    explanation: z.string().describe('A brief, one-sentence explanation of why the code is correct or wrong.'),
    output: z.string().describe('The simulated output of the code if it were run. Mention that this is a simulation.'),
});
export type CodeEvaluationOutput = z.infer<typeof CodeEvaluationOutputSchema>;


export async function evaluateCode(input: CodeEvaluationInput): Promise<CodeEvaluationOutput> {
    return codeEvaluatorFlow(input);
}


const codeEvaluatorFlow = ai.defineFlow({
    name: 'codeEvaluatorFlow',
    inputSchema: CodeEvaluationInputSchema,
    outputSchema: CodeEvaluationOutputSchema,
}, async (input) => {
    const { output } = await ai.generate({
        prompt: `You are a programming expert. The user was given the following challenge in ${input.language}:
---
${input.question}
---

Here is the user's code solution:
---
${input.code}
---

Please evaluate the code. 
1. Determine if the solution is correct or wrong. Set the 'isCorrect' field accordingly.
2. Provide a single-sentence explanation for your decision in the 'explanation' field.
3. Provide a simulated output as if the code were executed with a sample test case. Make it clear that the output is a simulation. Do not provide detailed feedback on style or efficiency.`,
        output: {
            schema: CodeEvaluationOutputSchema,
        },
    });
    return output!;
});
