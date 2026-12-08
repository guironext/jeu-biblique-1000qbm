import { and, desc, eq, inArray } from "drizzle-orm";
import { redirect } from "next/navigation";
import { Source_Serif_4 } from "next/font/google";
import { SuccessResult } from "@/app/ui/result-pages";
import type { DiplomaTemplate } from "@/app/ui/stage-diploma";
import { getPublishedStageInLocale } from "@/lib/catalog";
import { requireOnboardedPlayer } from "@/lib/dal";
import { db } from "@/lib/db";
import {
  attempts,
  questions,
  sectionProgress,
  sections,
} from "@/lib/db/schema";
import { getJoueurTranslations } from "@/lib/joueur-i18n";

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  weight: ["600", "700"],
});

export default async function SuccessPage({
  params,
}: {
  params: Promise<{ stageId: string; sectionId: string }>;
}) {
  const { stageId, sectionId } = await params;
  const { user, profile } = await requireOnboardedPlayer();

  const stage = await getPublishedStageInLocale(stageId, profile.locale);
  if (!stage) {
    redirect("/joueur/stages");
  }

  const section = await db.query.sections.findFirst({
    where: eq(sections.id, sectionId),
  });

  if (!section || section.stageId !== stage.id) {
    redirect("/joueur/stages");
  }

  const lastAttempt = await db.query.attempts.findFirst({
    where: and(
      eq(attempts.userId, user.id),
      eq(attempts.sectionId, sectionId),
    ),
    orderBy: [desc(attempts.finishedAt)],
  });

  if (!lastAttempt || !lastAttempt.passed) {
    redirect(`/joueur/stages/${stageId}`);
  }

  const totalQuestions = await db.query.questions.findMany({
    where: and(
      eq(questions.sectionId, sectionId),
      eq(questions.published, true),
    ),
  });

  const t = getJoueurTranslations(profile.locale);
  const total = totalQuestions.length;
  const percent = Math.round((lastAttempt.score / total) * 100);

  const scoreText = t.successScore
    .replace("{score}", String(lastAttempt.score))
    .replace("{total}", String(total))
    .replace("{percent}", String(percent));

  const diplomaTemplateByStage: Record<number, DiplomaTemplate> = {
    1: "stage-1",
    2: "stage-2",
    3: "stage-3",
    4: "stage-4",
    5: "stage-5",
  };
  const diplomaTemplate = diplomaTemplateByStage[stage.orderIndex];

  let diploma:
    | {
        playerName: string;
        downloadLabel: string;
        templateId: DiplomaTemplate;
      }
    | undefined;

  if (diplomaTemplate) {
    const publishedSections = await db.query.sections.findMany({
      where: and(eq(sections.stageId, stage.id), eq(sections.published, true)),
    });
    const sectionIds = publishedSections.map((item) => item.id);

    if (sectionIds.length > 0) {
      const progressRows = await db.query.sectionProgress.findMany({
        where: and(
          eq(sectionProgress.userId, user.id),
          inArray(sectionProgress.sectionId, sectionIds),
        ),
      });
      const passedIds = new Set(
        progressRows
          .filter((row) => row.status === "PASSED")
          .map((row) => row.sectionId),
      );
      const completedStage = publishedSections.every((item) =>
        passedIds.has(item.id),
      );

      if (completedStage) {
        diploma = {
          playerName:
            profile.fullName.trim() || user.email.split("@")[0] || "Joueur",
          downloadLabel: t.diplomaDownload,
          templateId: diplomaTemplate,
        };
      }
    }
  }

  return (
    <SuccessResult
      stageId={stageId}
      title={t.successTitle}
      message={t.successMessage}
      scoreText={scoreText}
      buttonText={t.successButton}
      headingClassName={sourceSerif.className}
      diploma={diploma}
    />
  );
}
