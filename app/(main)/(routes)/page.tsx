export default async function Home() {
  // const posts = await db.post.findMany({
  //   include: { author: true },
  //   orderBy: { createdAt: "desc" },
  //   take: 5,
  // });
  const postss = [
    {
      author: "Magnus Flours",
      date: "Aug 30",
      title: "NEON OSS Next.js Starter Kit",
      tags: ["#devchallenge", "#neonchallenge", "#postgres", "#database"],
      reactions: 3,
      readTime: "1 min read",
    },
    {
      author: "Andy Arenas",
      date: "Aug 29",
      title: "React 18 Released",
      tags: ["#react", "#javascript", "#webdev"],
      reactions: 12,
      readTime: "2 min read",
    },
    {
      author: "Hazel Bulatao",
      date: "Aug 28",
      title: "Understanding Async/Await in JavaScript",
      tags: ["#javascript", "#async", "#webdev"],
      reactions: 5,
      readTime: "3 min read",
    },
    {
      author: "Tristan Gascon",
      date: "Aug 27",
      title: "CSS Grid vs. Flexbox: When to Use Which",
      tags: ["#css", "#webdesign", "#frontend"],
      reactions: 8,
      readTime: "4 min read",
    },
    {
      author: "Hazmin Diaz",
      date: "Aug 26",
      title: "Exploring Node.js Performance Tips",
      tags: ["#nodejs", "#performance", "#backend"],
      reactions: 10,
      readTime: "5 min read",
    },
  ];

  const threads = [
    {
      title: "Bug Bounties",
    },
    {
      title: "What Does a -2 Reaction Mean? Is It a Bug?",
    },
    {
      title: "Latest Newsletter: Javascripts, Exponentials, Aliens & Slaves",
    },
    {
      title: "Using LLMs for productivity without replacing the human originality",
    },
    {
      title: "Seeking Feedback: A Chrome Extension for Tracking dev.to Reactions?",
    },
  ];

  return (
    <div className="">
      <div>
        <p className="text-4xl">What are we mastering today, JM?</p>
        <p>Every topic is an exam you can retake as often as you like.</p>
      </div>

      <div className="shadow-lg">
        <div className="w-11 aspect-[0.866] flex items-center justify-center bg-amber-400 [clip-path:polygon(50%_0%,100%_25%,100%_75%,50%_100%,0%_75%,0%_25%)]">
          CF
        </div>
        <div>
          <span>Contentful Certified Content Manager Exam</span>
        </div>
      </div>
    </div>
  );
}
