import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LessonPlayer } from "@/components/lesson-player";
import { ALL_LESSONS, getLesson } from "@/lib/courses";

export const dynamicParams = false;

export function generateStaticParams() {
  return ALL_LESSONS.map(({ topic, lesson }) => ({
    topic: topic.slug,
    lesson: lesson.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ topic: string; lesson: string }>;
}): Promise<Metadata> {
  const { topic: topicSlug, lesson: lessonSlug } = await params;
  const context = getLesson(topicSlug, lessonSlug);
  if (!context) return {};

  const title = `${context.lesson.title} — ${context.topic.title} practice`;
  const description = `${context.lesson.blurb} Ten free, game-like questions with instant explanations. No account required.`;

  return {
    title,
    description,
    robots: { index: false, follow: true },
  };
}

export default async function LessonPage({
  params,
}: {
  params: Promise<{ topic: string; lesson: string }>;
}) {
  const { topic: topicSlug, lesson: lessonSlug } = await params;
  const context = getLesson(topicSlug, lessonSlug);
  if (!context) notFound();

  return <LessonPlayer key={context.lesson.id} lessonId={context.lesson.id} />;
}
