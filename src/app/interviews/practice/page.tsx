import { VideoInterviewClient } from './video-interview-client';

export default function VideoInterviewPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline">Video Mock Interview</h1>
        <p className="text-muted-foreground">
          Practice live with your camera and get instant AI-powered audio feedback.
        </p>
      </div>
      <VideoInterviewClient />
    </div>
  );
}