import { AudioInterviewClient } from './audio-interview-client';

export default function AudioInterviewPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline">Audio Mock Interview</h1>
        <p className="text-muted-foreground">
          Practice and get instant AI-powered audio feedback.
        </p>
      </div>
      <AudioInterviewClient />
    </div>
  );
}
