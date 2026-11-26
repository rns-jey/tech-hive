"use client";

import { useState } from "react";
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
    text: string;
  }[];
  correct: string[];
  explanation: string;
};

type QuestionnaireSectionProps = {
  questions: Question[];
};

export default function QuestionnaireSection({ questions }: QuestionnaireSectionProps) {
  const [score, setScore] = useState<number | null>(null);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    const correctCount = questions.filter((question) => {
      const picked = formData.getAll(question.name) as string[]; // e.g. ["A"] or ["A", "C"]
      return picked.length === question.correct.length && question.correct.every((value) => picked.includes(value));
    }).length;

    setScore(Math.round((correctCount / questions.length) * 100));
  }

  if (score !== null) {
    return <div></div>;
  }

  return (
    <Questionnaire items={questions} shortcuts="letters" onSubmit={handleSubmit}>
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
                <span>{choice.text}</span>
              </QuestionnaireChoice>
            ))}
          </QuestionnaireChoices>
        </QuestionnaireItem>
      ))}

      <QuestionnaireActions>
        <QuestionnairePrevious />
        <QuestionnaireNext />
        <QuestionnaireSubmit />
      </QuestionnaireActions>
    </Questionnaire>
  );
}
