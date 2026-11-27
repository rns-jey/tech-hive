"use client";

import { cn } from "cn";
import {
  ArrowLeftIcon,
  CheckCircleIcon,
  InfoIcon,
  ListChecksIcon,
  ListIcon,
  Undo2Icon,
  XCircleIcon,
  XIcon,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Hexagon from "../atoms/Hexagon";
import { Alert, AlertDescription } from "../ui/Alert";
import { Button, buttonVariants } from "../ui/Button";
import { Card, CardContent, CardFooter } from "../ui/Card";
import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoices,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnairePrevious,
  QuestionnaireProgress,
  QuestionnaireSubmit,
  QuestionnaireTitle,
} from "../ui/Questionnaire";
import ExamTimer, { formatDuration } from "./ExamTimer";

type Question = {
  id: string;
  name: string;
  module: string;
  section: string;
  lesson: string;
  type: string;
  question: string;
  choices: {
    value: string;
  }[];
  correct: string[];
  explanation: string;
};

type QuestionnaireSectionProps = {
  questions: Question[];
  timeMinutes: number;
};

type Result = Question & { picked: string[]; isCorrect: boolean };

export default function QuestionnaireSection({ questions, timeMinutes }: QuestionnaireSectionProps) {
  const [score, setScore] = useState<number | null>(null);
  const [correct, setCorrect] = useState<number | null>(null);
  const [secondsTaken, setSecondsTaken] = useState(0);
  const formRef = useRef<HTMLFormElement>(null);
  const startedAt = useRef(0);
  const [mistakes, setMistakes] = useState<Result[]>([]);
  const [review, setReview] = useState(false);

  // Restart the clock on first load and on every retake.
  useEffect(() => {
    if (score === null) startedAt.current = Date.now();
  }, [score]);

  function grade(form: HTMLFormElement) {
    const formData = new FormData(form);

    const results: Result[] = questions.map((question) => {
      const picked = formData.getAll(question.name) as string[];
      const isCorrect =
        picked.length === question.correct.length && question.correct.every((value) => picked.includes(value));

      return { ...question, picked, isCorrect };
    });

    const correctCount = results.filter((r) => r.isCorrect).length;

    setMistakes(results.filter((r) => !r.isCorrect));
    setCorrect(correctCount);
    setSecondsTaken(Math.round((Date.now() - startedAt.current) / 1000));
    setScore(Math.round((correctCount / questions.length) * 100));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    grade(event.currentTarget);
  }

  // Grade the form directly instead of submitting it: the questionnaire blocks
  // submission while questions are unanswered, which is likely when time runs out.
  function handleExpire() {
    if (formRef.current) grade(formRef.current);
  }

  if (score !== null && review) {
    return (
      <div className="flex flex-col gap-2">
        <Button
          type="button"
          variant="ghost"
          className="touch-manipulation pl-0 w-fit"
          onClick={() => setReview(false)}
        >
          <ArrowLeftIcon /> Results
        </Button>

        <div>
          <p>Review missed questions</p>
          {mistakes.length} of {questions.length} in Contentful Certified Content Manager
        </div>

        <div className="flex flex-col gap-2">
          {mistakes.map((mistake, i) => (
            <article key={`${mistake.id}_mistake`} className="flex gap-4 border p-2 rounded-lg">
              <span className="tabular-nums">{i + 1}</span>
              <div className="flex flex-col gap-2">
                <p>{mistake.question}</p>
                <div className="grid grid-cols-2 items-start">
                  <span className="inline-flex items-center gap-1">
                    <XCircleIcon className="size-4 text-red-700" /> Your answer:
                  </span>
                  {mistake.picked.length > 0 ? (
                    <ul>
                      {mistake.picked.map((answer) => (
                        <li key={answer}>{answer}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-muted-foreground">Not answered</p>
                  )}
                </div>
                <div className="grid grid-cols-2 items-start">
                  <span className="inline-flex items-center gap-1">
                    <CheckCircleIcon className="size-4 text-green-700" /> Correct:
                  </span>
                  <ul>
                    {mistake.correct.map((answer) => (
                      <li key={answer}>{answer}</li>
                    ))}
                  </ul>
                </div>

                <Alert>
                  <InfoIcon />
                  <AlertDescription>{mistake.explanation}</AlertDescription>
                </Alert>
              </div>
            </article>
          ))}
        </div>

        <Button
          type="button"
          variant="outline"
          className="h-11 px-4 w-fit"
          onClick={() => {
            setScore(null);
          }}
        >
          <Undo2Icon />
          Retake exam
        </Button>
      </div>
    );
  }

  if (score !== null) {
    return (
      <div className="flex flex-col gap-2">
        <Card>
          <CardContent className="flex flex-col gap-2">
            <Hexagon className="bg-violet-200 text-violet-900 w-32 flex-col">
              <p>{score}%</p>
              <p>
                {correct} of {questions.length}
              </p>
            </Hexagon>

            <p className="uppercase">Contentful certified content manager</p>

            <p className="text-4xl">Larva</p>

            <p>Just hatched. Review what you missed and go again.</p>

            <div className="grid grid-cols-4 gap-1">
              <div>
                <div className="h-1 bg-purple-700 rounded-xl" />
                <p>Larva</p>
              </div>
              <div>
                <div className="h-1 bg-muted-foreground/30 rounded-xl" />
                <p>Worker</p>
              </div>
              <div>
                <div className="h-1 bg-muted-foreground/30 rounded-xl" />
                <p>Drone</p>
              </div>
              <div>
                <div className="h-1 bg-muted-foreground/30 rounded-xl" />
                <p>Queen Bee</p>
              </div>
            </div>

            <p>vs. previous attempt</p>
            <p>+8 pts (17%)</p>

            <p>Time taken</p>
            <p className="tabular-nums">{formatDuration(secondsTaken)}</p>
          </CardContent>
        </Card>

        <Button
          type="button"
          variant="outline"
          className="h-11 px-4 w-fit"
          onClick={() => {
            setScore(null);
          }}
        >
          <Undo2Icon />
          Retake exam
        </Button>

        <div className="flex gap-2">
          <Button type="button" variant="outline" className="h-11 px-4" onClick={() => setReview(true)}>
            <ListChecksIcon />
            Review {mistakes.length} missed
          </Button>

          <Link href="/" className={cn(buttonVariants({ variant: "outline" }), "h-11 px-4")}>
            <ListIcon />
            All topics
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="inline-flex items-center">
        <Link href="/topics/contentful" className={cn(buttonVariants({ variant: "ghost" }), "h-11 pl-0")}>
          <XIcon />
          Exit
        </Link>
        <p className="text-sm">Contentful Certified Content Manager</p>
      </div>
      <ExamTimer minutes={timeMinutes} onExpire={handleExpire} className="mb-2" />
      <Card>
        <Questionnaire ref={formRef} items={questions} shortcuts="letters" onSubmit={handleSubmit}>
          <CardContent>
            <QuestionnaireProgress />
            {questions.map((question) => (
              <QuestionnaireItem
                key={question.id}
                name={question.name}
                multiple={question.type === "select_all" ? true : false}
              >
                <QuestionnaireTitle>{question.question}</QuestionnaireTitle>
                <QuestionnaireChoices>
                  {question.choices.map((choice) => (
                    <QuestionnaireChoice key={choice.value} value={choice.value}>
                      <span>{choice.value}</span>
                    </QuestionnaireChoice>
                  ))}
                </QuestionnaireChoices>
              </QuestionnaireItem>
            ))}
          </CardContent>
          <CardFooter>
            <QuestionnaireActions>
              <QuestionnairePrevious />
              <QuestionnaireNext />
              <QuestionnaireSubmit />
            </QuestionnaireActions>
          </CardFooter>
        </Questionnaire>
      </Card>
    </div>
  );
}
