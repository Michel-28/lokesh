import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Download, File, UploadCloud, Video } from 'lucide-react';
import { Label } from '@/components/ui/label';

const existingResources = [
    {
        title: 'React Hooks Cheat Sheet',
        type: 'PDF',
        icon: File,
    },
    {
        title: 'Introduction to Python',
        type: 'Video',
        icon: Video,
    },
    {
        title: 'DSA Notes (Full Semester)',
        type: 'PDF',
        icon: File,
    },
];

export default function ResourcesPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline">Study Resources</h1>
        <p className="text-muted-foreground">
          Upload and access your study materials anytime, anywhere.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Upload New Resource</CardTitle>
          <CardDescription>
            You can upload PDF documents or video files.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form className="space-y-4">
            <div className="grid w-full max-w-sm items-center gap-1.5">
              <Label htmlFor="resource-file">Select File</Label>
              <Input id="resource-file" type="file" />
            </div>
            <Button>
              <UploadCloud className="mr-2 h-4 w-4" /> Upload
            </Button>
          </form>
        </CardContent>
      </Card>

      <div>
        <h2 className="text-2xl font-semibold tracking-tight font-headline mb-4">Your Library</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {existingResources.map((resource) => (
            <Card key={resource.title}>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-lg">{resource.title}</CardTitle>
                <resource.icon className="h-6 w-6 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">File type: {resource.type}</p>
              </CardContent>
              <CardFooter>
                <Button variant="outline" size="sm">
                  <Download className="mr-2 h-4 w-4" /> Download
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
