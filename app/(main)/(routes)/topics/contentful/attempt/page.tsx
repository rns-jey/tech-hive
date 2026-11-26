import QuestionnaireSection from "@/components/molecules/QuestionnaireSection";
import { pickRandomN } from "@/hooks/useQuestions";
import { contentful } from "@/lib/contentful";

export default function AttemptPage() {
  const questions = pickRandomN(contentful.questions, 10);

  return (
    <div className="rounded-xl shadow-md p-4">
      <QuestionnaireSection questions={questions} />
    </div>
  );
}
