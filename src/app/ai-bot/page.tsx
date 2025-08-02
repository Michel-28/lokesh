import { AiBotClient } from './ai-bot-client';

export default function AiBotPage() {
  return (
    <div className="h-[calc(100vh-theme(spacing.28))] flex flex-col">
       <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline">AI Doubt Solver</h1>
        <p className="text-muted-foreground mb-4">
            Have a question? Ask our AI assistant for a clear, concise answer.
        </p>
      </div>
      <AiBotClient />
    </div>
  );
}
