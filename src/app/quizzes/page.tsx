import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { QuizClient } from './quiz-client';

const quizzes = [
  {
    title: 'Data Structures & Algorithms',
    subject: 'Computer Science',
    questions: 15,
  },
  {
    title: 'React Fundamentals',
    subject: 'Web Development',
    questions: 20,
  },
  {
    title: 'Python Basics',
    subject: 'Programming',
    questions: 10,
  },
];

export default function QuizzesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline">Practice Quizzes</h1>
        <p className="text-muted-foreground">
          Sharpen your knowledge with our collection of quizzes.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {quizzes.map((quiz) => (
          <Card key={quiz.title} className="flex flex-col">
            <CardHeader>
              <CardTitle>{quiz.title}</CardTitle>
              <CardDescription>{quiz.subject}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
              <p className="text-sm text-muted-foreground">{quiz.questions} questions</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <QuizClient />
    </div>
  );
}
