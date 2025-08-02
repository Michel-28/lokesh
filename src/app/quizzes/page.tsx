import { QuizClient } from './quiz-client';

export default function QuizzesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline">AI Quiz Generator</h1>
        <p className="text-muted-foreground">
          Enter any topic to generate a practice quiz and test your knowledge.
        </p>
      </div>
      <QuizClient />
    </div>
  );
}
