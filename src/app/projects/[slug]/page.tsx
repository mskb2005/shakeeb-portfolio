import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Layers,
  Target,
} from "lucide-react";
import { ProjectImage } from "../../components/ProjectImage";
import { projects } from "../../data/portfolio";

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export default async function ProjectCaseStudy({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="mx-auto min-h-screen max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        href="/#projects"
        className="inline-flex items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2 text-xs font-medium text-zinc-300 transition hover:border-indigo-500 hover:text-white"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Portfolio
      </Link>

      <div className="mt-8 space-y-6 rounded-3xl border border-zinc-800/80 bg-zinc-950/80 p-6 sm:p-8">
        <div>
          <span className="inline-block rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 text-xs font-medium text-indigo-300">
            {project.highlight}
          </span>

          <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {project.title}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-zinc-400">
            {project.tagline}
          </p>
        </div>

        <ProjectImage src={project.image} alt={project.title} tall />

        <div className="flex flex-wrap items-center gap-3">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-500"
            >
              Visit Live App
              <ArrowUpRight className="h-4 w-4" />
            </a>
          )}
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-2.5 text-sm font-medium text-zinc-200 transition hover:border-zinc-500 hover:text-white"
          >
            <Code2 className="h-4 w-4" />
            View Source Code
          </a>
        </div>

        <div className="flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span
              key={t}
              className="rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-1 font-mono text-xs text-zinc-300"
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4">
        <section className="rounded-3xl border border-zinc-800/80 bg-zinc-950/80 p-6">
          <div className="flex items-center gap-2 text-sm font-semibold text-white">
            <Target className="h-4 w-4 text-indigo-400" />
            The Problem
          </div>
          <p className="mt-3 text-sm leading-relaxed text-zinc-300">
            {project.problem}
          </p>
        </section>

        <section className="rounded-3xl border border-zinc-800/80 bg-zinc-950/80 p-6">
          <div className="flex items-center gap-2 text-sm font-semibold text-white">
            <Layers className="h-4 w-4 text-indigo-400" />
            How I Built It
          </div>
          <ul className="mt-3 space-y-2.5 text-sm text-zinc-300">
            {project.solution.map((step) => (
              <li key={step} className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400" />
                <span>{step}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-3xl border border-zinc-800/80 bg-zinc-950/80 p-6">
          <div className="flex items-center gap-2 text-sm font-semibold text-white">
            <CheckCircle2 className="h-4 w-4 text-emerald-400" />
            Results & Impact
          </div>
          <ul className="mt-3 space-y-2.5 text-sm text-zinc-300">
            {project.outcomes.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}