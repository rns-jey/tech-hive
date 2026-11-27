import Hexagon from "@/components/atoms/Hexagon";
import { buttonVariants } from "@/components/ui/Button";
import { contentful } from "@/lib/contentful";
import { cn } from "cn";
import { ArrowLeftIcon, PlayIcon } from "lucide-react";
import Link from "next/link";

export default function ExamPage() {
  const exam = contentful;

  return (
    <div className="flex flex-col gap-4">
      <Link href="/" className={cn(buttonVariants({ variant: "ghost" }), "touch-manipulation w-fit pl-0 h-11")}>
        <ArrowLeftIcon /> All topics
      </Link>

      <div className="flex items-center gap-4">
        <Hexagon className="size-20 bg-violet-200">CF</Hexagon>
        <div className="text-wrap flex flex-col gap-0.5">
          <p className="text-xs tracking-widest text-muted-foreground">{exam.category}</p>
          <p className="text-4xl">{exam.title}</p>
          <p className="text-sm">{exam.description}</p>
        </div>
      </div>

      <Link
        href="/topics/contentful/attempt"
        className={cn(buttonVariants(), "w-fit h-11 px-4 touch-manipulation")}
      >
        <PlayIcon />
        Start exam
      </Link>

      <div>Best mastery</div>

      <div>Attempts</div>

      <div>
        <p>Exam format</p>
        <p>100 questions</p>
        <p>{exam.exam_info.format}</p>
        <p>{exam.exam_info.time_minutes} mins</p>
      </div>

      <div className="pb-10">
        <p>Attempt history</p>
        <p>No attempts yet. Your first score sets the baseline.</p>
      </div>
    </div>
  );
}
