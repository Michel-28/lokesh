'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Download, File, UploadCloud, Video, Search, Book, Youtube } from 'lucide-react';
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
    const [searchQuery, setSearchQuery] = useState('');

    const handleSearch = () => {
        if (!searchQuery) return;
        const googleQuery = encodeURIComponent(`${searchQuery} filetype:pdf`);
        const youtubeQuery = encodeURIComponent(`${searchQuery} tutorial`);
        window.open(`https://www.google.com/search?q=${googleQuery}`, '_blank');
        window.open(`https://www.youtube.com/results?search_query=${youtubeQuery}`, '_blank');
      };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline">Study Resources</h1>
        <p className="text-muted-foreground">
          Upload and access your study materials or search for new resources online.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Search for Resources</CardTitle>
          <CardDescription>
            Find e-books and video tutorials for any subject. This will open search results in a new tab.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex w-full max-w-lg items-center space-x-2">
            <Input
              id="resource-search"
              type="text"
              placeholder="e.g., Data Structures, Machine Learning"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            />
            <Button onClick={handleSearch} disabled={!searchQuery}>
              <Search className="mr-2 h-4 w-4" /> Search
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-2 gap-8">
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
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1">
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
    </div>
  );
}
