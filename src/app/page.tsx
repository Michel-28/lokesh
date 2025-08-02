import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Bot, BookOpen, FileQuestion, FileText, Mic, ClipboardList, Code, GraduationCap } from 'lucide-react';
import Link from 'next/link';

const features = [
  {
    title: 'Practice Interviews',
    description: 'Hone your skills with HR & technical mock interviews.',
    icon: Mic,
    href: '/interviews',
    color: 'text-blue-500',
  },
  {
    title: 'Take a Quiz',
    description: 'Test your knowledge with practice quizzes on various subjects.',
    icon: FileQuestion,
    href: '/quizzes',
    color: 'text-green-500',
  },
  {
    title: 'AI Study Planner',
    description: 'Generate a personalized study plan for any subject.',
    icon: ClipboardList,
    href: '/study-plan',
    color: 'text-yellow-500',
  },
    {
    title: 'Coding Practice',
    description: 'Practice coding challenges in various languages.',
    icon: Code,
    href: '/coding-practice',
  },
  {
    title: 'Build Your Resume',
    description: 'Create a professional resume with our easy-to-use templates.',
    icon: FileText,
    href: '/resume',
    color: 'text-purple-500',
  },
  {
    title: 'Study Resources',
    description: 'Access and upload PDFs, videos, and topic summaries.',
    icon: BookOpen,
    href: '/resources',
    color: 'text-orange-500',
  },
  {
    title: 'AI Tutor',
    description: 'Get in-depth explanations, summaries, and quizzes on any topic.',
    icon: GraduationCap,
    href: '/ai-tutor',
  },
  {
    title: 'Ask the AI Bot',
    description: 'Get instant answers to your academic questions.',
    icon: Bot,
    href: '/ai-bot',
    color: 'text-red-500',
  },
];

export default function Home() {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight font-headline">Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome to EduPilot, your all-in-one companion for academic and career success.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => (
          <Link href={feature.href} key={feature.href}>
            <Card className="h-full hover:shadow-lg transition-shadow duration-300 group">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{feature.title}</CardTitle>
                <feature.icon className="h-5 w-5 text-muted-foreground group-hover:scale-110 transition-transform" />
              </CardHeader>
              <CardContent>
                <p className="text-xs text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
