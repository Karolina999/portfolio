import school from "@/assets/logos/school.webp";
import university from "@/assets/logos/university.webp";
import { Icon } from "@/components/ui/icon";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { dates } from "./experience-data";
import { Diploma } from "./diploma";
import { GradeRosette } from "./grade-rosette";
import { JobPage } from "./job-page";
import { TimelineStop } from "./timeline-stop";
import styles from "./timeline.module.scss";

type ExperienceProps = {
  content: Dictionary["experience"];
};

export function Experience({ content }: ExperienceProps) {
  const { job, university: studies, school: technicalSchool } = content;

  return (
    <section
      id="experience"
      className="flex scroll-mt-10 flex-col gap-7 py-12 sm:gap-9 sm:py-16 md:gap-10 md:py-20 lg:gap-12 lg:py-24"
    >
      <SectionHeading {...content.heading} />
      <div className="relative">
        <svg
          aria-hidden="true"
          viewBox="0 0 24 600"
          preserveAspectRatio="none"
          fill="none"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeDasharray="1 9"
          className={`${styles.trail} stroke-ink`}
        >
          <path
            vectorEffect="non-scaling-stroke"
            d="M12 0C24 50 0 100 12 150S24 250 12 300 0 400 12 450 24 550 12 600"
          />
        </svg>
        <ol className={styles.timeline}>
          <TimelineStop dates={dates.job} current>
            <div className={styles.card}>
              <JobPage job={job} />
            </div>
          </TimelineStop>
          <TimelineStop dates={dates.university}>
            <Diploma
              kind={studies.kind}
              title={studies.title}
              logo={university}
              aside={
                <GradeRosette
                  grade={studies.grade}
                  label={studies.gradeLabel}
                />
              }
              className={`${styles.card} [transform:rotate(-0.5deg)]`}
            >
              <p className="text-muted">{studies.text}</p>
              <p className="text-sm text-muted">{studies.note}</p>
              <a
                href="#projects"
                className="inline-flex items-center gap-1.5 text-[15px] font-bold text-accent underline decoration-[1.5px] underline-offset-4"
              >
                {studies.thesis}
                <Icon name="arrow-down" size={16} strokeWidth={2.2} />
              </a>
            </Diploma>
          </TimelineStop>
          <TimelineStop dates={dates.school}>
            <Diploma
              kind={technicalSchool.kind}
              title={technicalSchool.title}
              logo={school}
              className={`${styles.card} max-w-[720px] self-start [transform:rotate(0.7deg)]`}
            >
              <p className="text-muted">{technicalSchool.text}</p>
            </Diploma>
          </TimelineStop>
        </ol>
      </div>
    </section>
  );
}
