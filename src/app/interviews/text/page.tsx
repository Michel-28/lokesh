import { InterviewSection } from './interview-section';

export default function TextInterviewPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline">Text-based Mock Interviews</h1>
        <p className="text-muted-foreground">
          Select a question, prepare your answer, and get instant AI-powered feedback.
        </p>
      </div>
      <InterviewSection />
    </div>
  );
}
