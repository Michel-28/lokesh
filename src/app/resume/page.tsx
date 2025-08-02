import { ResumeBuilder } from './resume-builder';
import { ResumeAnalyzer } from './resume-analyzer';
import { Separator } from '@/components/ui/separator';

export default function ResumePage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline">Resume Tools</h1>
        <p className="text-muted-foreground">
          Analyze your resume for a specific job or build a new one from a template.
        </p>
      </div>

      <ResumeAnalyzer />

      <Separator className="my-8" />

      <ResumeBuilder />
    </div>
  );
}
