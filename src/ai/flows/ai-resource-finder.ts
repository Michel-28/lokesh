'use server';

/**
 * @fileOverview An AI flow for finding educational resources like e-books and YouTube tutorials.
 *
 * - findResources - A function that returns a list of resources for a given query.
 * - ResourceFinderInput - The input type for the findResources function.
 * - ResourceFinderOutput - The return type for the findResources function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ResourceFinderInputSchema = z.object({
  query: z.string().describe('The topic to search for resources on.'),
});
export type ResourceFinderInput = z.infer<typeof ResourceFinderInputSchema>;

const ResourceSchema = z.object({
  title: z.string().describe('The title of the resource.'),
  url: z.string().describe('The URL link to the resource.'),
});

const ResourceFinderOutputSchema = z.object({
  ebooks: z.array(ResourceSchema).describe('A list of relevant e-book links with their titles.'),
  youtubeTutorials: z.array(ResourceSchema).describe('A list of relevant YouTube tutorial links with their titles.'),
});
export type ResourceFinderOutput = z.infer<typeof ResourceFinderOutputSchema>;

export async function findResources(input: ResourceFinderInput): Promise<ResourceFinderOutput> {
  return resourceFinderFlow(input);
}

const resourceFinderPrompt = ai.definePrompt({
  name: 'resourceFinderPrompt',
  input: {schema: ResourceFinderInputSchema},
  output: {schema: ResourceFinderOutputSchema},
  prompt: `You are an expert research assistant. For the given query: {{{query}}}, find 3 to 5 relevant, publicly accessible e-books (preferably PDFs) and 3 to 5 YouTube tutorials.
  
  Focus on high-quality, free, and accessible materials that would be suitable for a student. Ensure the URLs are valid and directly lead to the content.

  **Crucially, the resources must be directly related to the user's query: "{{{query}}}". Do not provide resources on other topics.**
  `,
});

const resourceFinderFlow = ai.defineFlow(
  {
    name: 'resourceFinderFlow',
    inputSchema: ResourceFinderInputSchema,
    outputSchema: ResourceFinderOutputSchema,
  },
  async input => {
    const {output} = await resourceFinderPrompt(input);
    return output!;
  }
);
