import { CodingPracticeClient } from './coding-practice-client';

export default function CodingPracticePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline">Coding Practice</h1>
        <p className="text-muted-foreground">
          Select a language, get a challenge, and test your coding skills.
        </p>
      </div>
      <CodingPracticeClient />
    </div>
  );
}
