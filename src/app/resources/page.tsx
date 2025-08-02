'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Download, File, UploadCloud, Video, Search, Book, Youtube, Loader2, ExternalLink } from 'lucide-react';
import { Label } from '@/components/ui/label';
import { findResources, ResourceFinderOutput } from '@/ai/flows/ai-resource-finder';
import Link from 'next/link';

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
    const [isLoading, setIsLoading] = useState(false);
    const [searchResults, setSearchResults] = useState<ResourceFinderOutput | null>(null);

    const handleSearch = async () => {
        if (!searchQuery) return;
        setIsLoading(true);
        setSearchResults(null);
        try {
            const results = await findResources({ query: searchQuery });
            setSearchResults(results);
        } catch (error) {
            console.error("Failed to fetch resources:", error);
            // Optionally, show an error message to the user
        }
        setIsLoading(false);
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
            Find e-books and video tutorials for any subject.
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
            <Button onClick={handleSearch} disabled={!searchQuery || isLoading}>
              {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Search className="mr-2 h-4 w-4" />}
               Search
            </Button>
          </div>
        </CardContent>
      </Card>
      
      {isLoading && (
        <div className="flex justify-center items-center py-10">
            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
            <p className="ml-4 text-muted-foreground">Finding resources...</p>
        </div>
      )}

      {searchResults && (
        <div className="grid md:grid-cols-2 gap-8">
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline flex items-center gap-2"><Book className="h-6 w-6" /> E-Books & PDFs</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                    {searchResults.ebooks.map((ebook, index) => (
                        <Link href={ebook.url} target="_blank" rel="noopener noreferrer" key={`ebook-${index}`} className="flex items-center gap-3 p-2 rounded-md hover:bg-muted transition-colors group">
                           <File className="h-5 w-5 text-muted-foreground" />
                           <span className="flex-1 text-sm font-medium">{ebook.title}</span>
                           <ExternalLink className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                        </Link>
                    ))}
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline flex items-center gap-2"><Youtube className="h-6 w-6" /> YouTube Tutorials</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                    {searchResults.youtubeTutorials.map((video, index) => (
                        <Link href={video.url} target="_blank" rel="noopener noreferrer" key={`video-${index}`} className="flex items-center gap-3 p-2 rounded-md hover:bg-muted transition-colors group">
                           <Video className="h-5 w-5 text-muted-foreground" />
                           <span className="flex-1 text-sm font-medium">{video.title}</span>
                           <ExternalLink className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                        </Link>
                    ))}
                </CardContent>
            </Card>
        </div>
      )}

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
