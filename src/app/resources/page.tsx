'use client';

import { useState, useEffect, useCallback } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { File, Video, Search, Book, Youtube, Loader2, ExternalLink } from 'lucide-react';
import { findResources, ResourceFinderOutput } from '@/ai/flows/ai-resource-finder';
import Link from 'next/link';

export default function ResourcesPage() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const [searchQuery, setSearchQuery] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [searchResults, setSearchResults] = useState<ResourceFinderOutput | null>(null);

    const handleSearch = useCallback(async (query: string) => {
        if (!query) return;
        setIsLoading(true);
        setSearchResults(null);
        try {
            const results = await findResources({ query });
            setSearchResults(results);
        } catch (error) {
            console.error("Failed to fetch resources:", error);
            // Optionally, show an error message to the user
        }
        setIsLoading(false);
    }, []);

    useEffect(() => {
        const topicFromParams = searchParams.get('topic');
        if (topicFromParams) {
            setSearchQuery(topicFromParams);
            handleSearch(topicFromParams);
            // Clean the URL to avoid re-triggering on refresh
            router.replace('/resources', undefined);
        }
    }, [searchParams, handleSearch, router]);
    
    const handleManualSearch = () => {
        handleSearch(searchQuery);
    }


  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline">Study Resources</h1>
        <p className="text-muted-foreground">
          Find e-books and video tutorials for any subject.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Search for Resources</CardTitle>
          <CardDescription>
            Enter a topic to find relevant e-books and video tutorials.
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
              onKeyDown={(e) => e.key === 'Enter' && handleManualSearch()}
            />
            <Button onClick={handleManualSearch} disabled={!searchQuery || isLoading}>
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
                    {searchResults.ebooks.length > 0 ? searchResults.ebooks.map((ebook, index) => (
                        <Link href={ebook.url} target="_blank" rel="noopener noreferrer" key={`ebook-${index}`} className="flex items-center gap-3 p-2 rounded-md hover:bg-muted transition-colors group">
                           <File className="h-5 w-5 text-muted-foreground" />
                           <span className="flex-1 text-sm font-medium">{ebook.title}</span>
                           <ExternalLink className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                        </Link>
                    )) : <p className="text-sm text-muted-foreground">No e-books found for this topic.</p>}
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline flex items-center gap-2"><Youtube className="h-6 w-6" /> YouTube Tutorials</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                    {searchResults.youtubeTutorials.length > 0 ? searchResults.youtubeTutorials.map((video, index) => (
                        <Link href={video.url} target="_blank" rel="noopener noreferrer" key={`video-${index}`} className="flex items-center gap-3 p-2 rounded-md hover:bg-muted transition-colors group">
                           <Video className="h-5 w-5 text-muted-foreground" />
                           <span className="flex-1 text-sm font-medium">{video.title}</span>
                           <ExternalLink className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                        </Link>
                    )) : <p className="text-sm text-muted-foreground">No YouTube tutorials found for this topic.</p>}
                </CardContent>
            </Card>
        </div>
      )}
    </div>
  );
}
