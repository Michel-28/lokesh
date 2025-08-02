'use client';

import { useState, useRef } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Loader2, Wand2, Upload, FileText, BarChart, Lightbulb, CheckCircle, XCircle } from 'lucide-react';
import { analyzeResume, ResumeAnalysisOutput } from '@/ai/flows/ai-resume-analyzer';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const jobRoles = [
    "Software Engineer",
    "Product Manager",
    "Data Scientist",
    "UX/UI Designer",
    "Marketing Manager",
    "Business Analyst"
];


export function ResumeAnalyzer() {
    const [jobRole, setJobRole] = useState('');
    const [resumeText, setResumeText] = useState('');
    const [fileName, setFileName] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [analysis, setAnalysis] = useState<ResumeAnalysisOutput | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const { toast } = useToast();

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            // Basic check for text-based files is still a good idea for better user experience.
            // For this implementation, we will attempt to read any file as text.
            // For more robust solution, a library to parse docx/pdf would be needed.
            const reader = new FileReader();
            reader.onload = (e) => {
                const text = e.target?.result as string;
                if (text) {
                    setResumeText(text);
                    setFileName(file.name);
                } else {
                     toast({
                        variant: 'destructive',
                        title: 'File Read Error',
                        description: 'Could not read text from the uploaded file. Please try a different file.',
                    });
                }
            };
             reader.onerror = () => {
                toast({
                    variant: 'destructive',
                    title: 'File Read Error',
                    description: 'Could not read the uploaded file. Please ensure it is a valid text document.',
                });
            };
            reader.readAsText(file);
        }
    };

    const handleAnalyze = async () => {
        if (!jobRole || !resumeText) {
            toast({
                variant: 'destructive',
                title: 'Missing Information',
                description: 'Please select a job role and upload your resume.',
            });
            return;
        }
        setIsLoading(true);
        setAnalysis(null);
        try {
            const result = await analyzeResume({ jobRole, resumeText });
            setAnalysis(result);
        } catch (error) {
            console.error('Failed to analyze resume:', error);
            toast({
                variant: 'destructive',
                title: 'Analysis Failed',
                description: 'There was an error analyzing your resume. Please try again.',
            });
        }
        setIsLoading(false);
    };

    const handleUploadClick = () => {
        fileInputRef.current?.click();
    };

    return (
        <div className="grid gap-8 lg:grid-cols-2">
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Resume Analyzer</CardTitle>
                    <CardDescription>Get AI feedback on your resume for a specific job role.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="job-role-select">Target Job Role</Label>
                        <Select value={jobRole} onValueChange={setJobRole} disabled={isLoading}>
                            <SelectTrigger id="job-role-select">
                                <SelectValue placeholder="Select a job role" />
                            </SelectTrigger>
                            <SelectContent>
                                {jobRoles.map((role) => (
                                    <SelectItem key={role} value={role}>{role}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                     <div className="space-y-2">
                        <Label>Upload Resume</Label>
                        <Input
                            type="file"
                            ref={fileInputRef}
                            onChange={handleFileChange}
                            className="hidden"
                            disabled={isLoading}
                        />
                        <Button variant="outline" onClick={handleUploadClick} disabled={isLoading} className="w-full justify-start text-left font-normal">
                           <Upload className="mr-2" />
                           {fileName || 'Choose a file...'}
                        </Button>
                        {fileName && <p className="text-xs text-muted-foreground flex items-center gap-1.5"><FileText className="h-3 w-3" /> {fileName} uploaded successfully.</p>}
                    </div>
                </CardContent>
                <CardFooter>
                    <Button onClick={handleAnalyze} disabled={isLoading || !jobRole || !resumeText}>
                        {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
                        Analyze Resume
                    </Button>
                </CardFooter>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">AI Analysis</CardTitle>
                    <CardDescription>Results of your resume analysis will appear here.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    {isLoading && (
                        <div className="flex items-center text-muted-foreground">
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            <p>Analyzing... This may take a moment.</p>
                        </div>
                    )}
                    
                    {analysis ? (
                        <div className="space-y-6">
                             <div>
                                <h3 className="font-semibold mb-2 flex items-center gap-2"><BarChart className="h-5 w-5"/> Chance of Success</h3>
                                <div className={cn("flex items-center gap-2 rounded-md p-3 text-sm", 
                                    analysis.chanceOfSuccess === 'High' && 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300',
                                    analysis.chanceOfSuccess === 'Medium' && 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-300',
                                    analysis.chanceOfSuccess === 'Low' && 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300'
                                )}>
                                    {analysis.chanceOfSuccess === 'High' && <CheckCircle className="h-5 w-5" />}
                                    {analysis.chanceOfSuccess === 'Medium' && <Lightbulb className="h-5 w-5" />}
                                    {analysis.chanceOfSuccess === 'Low' && <XCircle className="h-5 w-5" />}
                                    <span className="font-bold">{analysis.chanceOfSuccess}</span>
                                </div>
                             </div>
                             <div>
                                <h3 className="font-semibold mb-2 flex items-center gap-2"><Lightbulb className="h-5 w-5" /> Suggestions for Improvement</h3>
                                <div className="prose prose-sm dark:prose-invert max-w-none space-y-2">
                                    {analysis.feedback.split('\n').map((paragraph, index) => (
                                      paragraph.trim() && <p key={index}>{paragraph}</p>
                                    ))}
                                </div>
                             </div>
                        </div>
                    ) : (
                         !isLoading && (
                            <div className="flex flex-col items-center justify-center h-full text-muted-foreground text-center p-8">
                                <FileText className="h-12 w-12 mb-4" />
                                <p>Your analysis will be shown here.</p>
                            </div>
                        )
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
