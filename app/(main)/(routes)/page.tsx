import Hexagon from "@/components/atoms/Hexagon";
import { Button } from "@/components/ui/Button";
import Link from "next/link";

export default async function Home() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-1.5">
        <p className="text-4xl">What are we mastering today, JM?</p>
        <p>Every topic is an exam you can retake as often as you like.</p>
      </div>

      <div className="grid grid-cols-1 pt-4">
        <Link href="/topics/contentful">
          <Button type="button" variant="outline" className="h-fit p-4 touch-manipulation w-full">
            <article className="flex flex-col gap-2">
              <div className="flex justify-between">
                <Hexagon className="w-11 bg-purple-200">CF</Hexagon>
                <p className="text-muted-foreground">CMS</p>
              </div>

              <div className="text-left">
                <p>Contentful Certified Content Manager Exam</p>
                <p className="text-wrap text-xs font-normal text-muted-foreground">
                  Spaces, content types, entries, assets, publishing and localisation.
                </p>
              </div>

              <div className="flex justify-between pt-4">
                <div className="flex gap-1.5">
                  <div className="flex gap-0.5">
                    <Hexagon className="w-4 bg-purple-100" />
                    <Hexagon className="w-4 bg-purple-100" />
                    <Hexagon className="w-4 bg-purple-100" />
                    <Hexagon className="w-4 bg-purple-100" />
                  </div>
                  <span className="text-[10px] font-normal">Not attempted</span>
                </div>

                <span className="text-[10px] font-normal text-muted-foreground">100 questions</span>
              </div>
            </article>
          </Button>
        </Link>
      </div>
    </div>
  );
}
