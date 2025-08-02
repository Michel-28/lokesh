'use server';

/**
 * @fileOverview AI Tutor flows for summarizing text and explaining concepts.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Summarize Text Flow
const SummarizeTextInputSchema = z.object({
  text: z.string().describe('The text to be summarized.'),
  format: z.enum(['paragraphs', 'bullet-points']).describe('The desired format for the summary.'),
});
export type SummarizeTextInput = z.infer<typeof SummarizeTextInputSchema>;

const SummarizeTextOutputSchema = z.object({
  summary: z.string().describe('The generated summary.'),
});
export type SummarizeTextOutput = z.infer<typeof SummarizeTextOutputSchema>;

export async function summarizeText(input: SummarizeTextInput): Promise<SummarizeTextOutput> {
  return summarizeTextFlow(input);
}

const summarizeTextFlow = ai.defineFlow(
  {
    name: 'summarizeTextFlow',
    inputSchema: SummarizeTextInputSchema,
    outputSchema: SummarizeTextOutputSchema,
  },
  async (input) => {
    const { output } = await ai.generate({
      prompt: `Summarize the following text. The summary should be in ${input.format}.

Text:
---
${input.text}
---`,
      output: { schema: SummarizeTextOutputSchema },
    });
    return output!;
  }
);


// Explain Concept Flow
const ExplainConceptInputSchema = z.object({
  concept: z.string().describe('The concept or topic to be explained.'),
});
export type ExplainConceptInput = z.infer<typeof ExplainConceptInputSchema>;

const ExplainConceptOutputSchema = z.object({
  explanation: z.string().describe('The detailed explanation of the concept.'),
});
export type ExplainConceptOutput = z.infer<typeof ExplainConceptOutputSchema>;

export async function explainConcept(input: ExplainConceptInput): Promise<ExplainConceptOutput> {
  return explainConceptFlow(input);
}

const explainConceptFlow = ai.defineFlow(
  {
    name: 'explainConceptFlow',
    inputSchema: ExplainConceptInputSchema,
    outputSchema: ExplainConceptOutputSchema,
  },
  async (input) => {
    const { output } = await ai.generate({
      prompt: `You are an expert teacher explaining a concept to a student who is a beginner. Provide a detailed, step-by-step explanation for the following topic. Use analogies and simple terms where possible.

Topic: ${input.concept}`,
      output: { schema: ExplainConceptOutputSchema },
    });
    return output!;
  }
);
