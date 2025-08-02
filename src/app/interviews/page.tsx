import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, Mic, Headphones, Video } from 'lucide-react';

export default function InterviewsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline">Mock Interviews</h1>
        <p className="text-muted-foreground">
          Hone your skills with AI-powered interview practice.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        <Card className="flex flex-col">
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-3"><Mic /> Text-based Practice</CardTitle>
            <CardDescription>
              Select a question, type your answer, and get instant written feedback from our AI coach. Perfect for refining the content of your answers.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex-grow">
            {/* You can add a small visual or icon here if you want */}
          </CardContent>
          <CardContent>
            <Button asChild>
              <Link href="/interviews/text">
                Start Text Practice <ArrowRight className="ml-2" />
              </Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="flex flex-col">
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-3"><Headphones /> Audio Practice</CardTitle>
            <CardDescription>
              Practice your delivery by getting AI feedback on your answer, delivered via audio, to simulate a real interview scenario.
            </CardDescription>
          </CardHeader>
           <CardContent className="flex-grow">
            {/* You can add a small visual or icon here if you want */}
          </CardContent>
          <CardContent>
             <Button asChild>
              <Link href="/interviews/audio">
                Start Audio Practice <ArrowRight className="ml-2" />
              </Link>
            </Button>
          </CardContent>
        </Card>
        
        <Card className="flex flex-col">
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-3"><Video /> Video Practice</CardTitle>
            <CardDescription>
                Practice in a more realistic setting with a live video feed of yourself while you answer questions and receive audio feedback.
            </CardDescription>
          </CardHeader>
           <CardContent className="flex-grow">
            {/* You can add a small visual or icon here if you want */}
          </CardContent>
          <CardContent>
             <Button asChild>
              <Link href="/interviews/video">
                Start Video Practice <ArrowRight className="ml-2" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
