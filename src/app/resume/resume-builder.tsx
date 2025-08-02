import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Eye, FilePlus2 } from 'lucide-react';

const templates = [
  {
    name: 'Modern',
    description: 'A clean and modern design for tech roles.',
    image: 'https://placehold.co/400x566.png',
    hint: 'resume template',
  },
  {
    name: 'Classic',
    description: 'A timeless and professional template for traditional industries.',
    image: 'https://placehold.co/400x566.png',
    hint: 'resume elegant',
  },
  {
    name: 'Creative',
    description: 'A vibrant and creative layout for design and arts.',
    image: 'https://placehold.co/400x566.png',
    hint: 'resume creative',
  },
  {
    name: 'Minimalist',
    description: 'A simple, text-focused template for academics and researchers.',
    image: 'https://placehold.co/400x566.png',
    hint: 'resume simple',
  },
];

export function ResumeBuilder() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight font-headline">Resume Builder</h2>
        <p className="text-muted-foreground">
          Choose a template to start building your professional resume.
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {templates.map((template) => (
          <Card key={template.name} className="overflow-hidden group">
            <CardContent className="p-0">
              <Image
                src={template.image}
                alt={`${template.name} resume template`}
                width={400}
                height={566}
                className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-300"
                data-ai-hint={template.hint}
              />
            </CardContent>
            <CardHeader>
              <CardTitle className="text-lg">{template.name}</CardTitle>
            </CardHeader>
            <CardFooter className="flex gap-2">
              <Button variant="outline" size="sm">
                <Eye className="mr-2 h-4 w-4" /> Preview
              </Button>
              <Button asChild size="sm">
                <Link href={`/resume/build?template=${template.name.toLowerCase()}`}>
                  <FilePlus2 className="mr-2 h-4 w-4" /> Use Template
                </Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
