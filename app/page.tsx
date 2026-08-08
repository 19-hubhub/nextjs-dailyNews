import NewsletterForm from "./components/newsletter-form";

type Category = {
  name: string;
  description: string;
};

const categories: Category[] = [
  {
    name: "AI",
    description:
      "Latest news and insights in the world of AI. Stay updated with the latest developments and trends in AI.",
  },
  {
    name: "Startups",
    description:
      "Business news and insights in the world of startups. Stay updated with the latest developments and trends in startups.",
  },
  {
    name: "Tech",
    description:
      "Latest news and insights in the world of tech. Stay updated with the latest developments and trends in tech.",
  },
];

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-zinc-900">
      <header className="border-b border-zinc-200">
        <nav className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-5">
          <a
            href="/"
            className="text-lg font-semibold tracking-tight text-zinc-900"
          >
            Daily News
          </a>
          <div className="flex items-center gap-6 text-sm text-zinc-500">
            <a href="#" className="transition-colors hover:text-zinc-900">
              About
            </a>
            <a href="#" className="transition-colors hover:text-zinc-900">
              Contact
            </a>
          </div>
        </nav>
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1 px-6">
        <section className="flex flex-col items-center pb-20 pt-20 text-center">
          <h1 className="text-5xl font-semibold tracking-tight">
            Daily Briefs of AI
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-zinc-500">
            Discover the latest news and insights in the world of AI. Stay
            updated with the latest developments and trends in artificial
            intelligence.
          </p>
          <NewsletterForm />
        </section>

        <section className="grid grid-cols-1 gap-6 pb-24 md:grid-cols-3">
          {categories.map((category) => (
            <a
              key={category.name}
              href="#"
              className="group flex flex-col rounded-2xl bg-[#F9FBFC] p-8 transition-colors hover:bg-[#F1F4F7]"
            >
              <h2 className="text-xl font-semibold text-zinc-900">
                {category.name}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-500">
                {category.description}
              </p>
            </a>
          ))}
        </section>
      </main>
    </div>
  );
}
