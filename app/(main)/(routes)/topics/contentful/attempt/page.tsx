import QuestionnaireSection from "@/components/molecules/QuestionnaireSection";
import { pickRandomQuestions } from "@/hooks/useQuestions";
import { contentful } from "@/lib/contentful";

export default function AttemptPage() {
  const questions = pickRandomQuestions(contentful.questions, 5);

  return (
    <QuestionnaireSection
      topic={contentful.title}
      questions={questions}
      timeMinutes={contentful.exam_info.time_minutes}
    />
  );
}
