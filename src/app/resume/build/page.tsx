import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ResumeEditor } from "./resume-editor";

export default function ResumeBuildPage() {
    return (
        <div className="space-y-6">
            <Button asChild variant="outline" size="sm">
                <Link href="/resume">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to Resume Tools
                </Link>
            </Button>
            
            <div>
                <h1 className="text-3xl font-bold tracking-tight font-headline">Build Your Resume</h1>
                <p className="text-muted-foreground">
                    Fill out the sections below to generate your professional resume.
                </p>
            </div>

            <ResumeEditor />
        </div>
    )
}
