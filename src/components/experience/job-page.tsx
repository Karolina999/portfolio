import { Icon } from "@/components/ui/icon";
import { RichText } from "@/components/ui/rich-text";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { BuddyLogo } from "./buddy-logo";
import { JOB_TITLE } from "./experience-data";
import styles from "./job-page.module.scss";

type JobPageProps = {
  job: Dictionary["experience"]["job"];
};

/** Current job, written on a sheet of lined paper. */
export function JobPage({ job }: JobPageProps) {
  return (
    <div className={styles.sheet}>
      <div className={styles.header}>
        <BuddyLogo className={styles.logo} />
        <div className="min-w-0 flex-1 lg:flex-initial">
          <h3 className={styles.title}>{JOB_TITLE}</h3>
          <p className="text-muted">{job.place}</p>
        </div>
        <p className={`${styles.note} font-hand text-accent`}>
          <svg
            aria-hidden="true"
            viewBox="0 0 30 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={styles.arrow}
          >
            {/* Up to the logo, or left to the job title on wide screens. */}
            <path
              className="lg:hidden"
              d="M25 19C15 21 11 14 12 3M6.8 9.1L12 3l4 6.9"
            />
            <path
              className="hidden lg:block"
              d="M28 5C21 15 12 16 3 12M10.9 10.5L3 12l4.1 6.9"
            />
          </svg>
          {job.note}
        </p>
      </div>
      <h4 className="font-hand text-[26px] font-bold text-accent sm:text-[27px] md:text-[28px] lg:text-3xl">
        {job.dutiesTitle}
      </h4>
      <p className="max-w-[660px] font-medium">{job.lead}</p>
      <ul className="max-w-[840px] text-muted">
        {job.duties.map((duty) => (
          <li key={duty} className="flex gap-3">
            <Icon
              name="check"
              size={20}
              strokeWidth={2.8}
              className="mt-1 flex-none text-accent sm:mt-1.5"
            />
            <span>
              <RichText text={duty} />
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
