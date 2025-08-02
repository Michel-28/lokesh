import { AiTutorClient } from './ai-tutor-client';

export default function AiTutorPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline">AI Tutor</h1>
        <p className="text-muted-foreground">
          Your personal AI-powered study assistant.
        </p>
      </div>
      <AiTutorClient />
    </div>
  );
}
