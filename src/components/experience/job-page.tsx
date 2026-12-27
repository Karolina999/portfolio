import { Icon } from "@/components/ui/icon";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { BuddyLogo } from "./buddy-logo";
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
          <h3 className={styles.title}>Frontend Developer</h3>
          <p className="text-muted">{job.place}</p>
        </div>
        <p className={`${styles.note} font-hand text-accent`}>
          <svg
            aria-hidden="true"
            width="26"
            height="22"
            viewBox="0 0 30 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="flex-none rotate-90 lg:rotate-0"
          >
            <path d="M27 4C17 3 8 7 4 17M2 9l2 9 8-4" />
          </svg>
          {job.note}
        </p>
      </div>
      <h4 className="font-hand text-[26px] font-bold text-accent sm:text-[27px] md:text-[28px] lg:text-3xl">
        {job.dutiesTitle}
      </h4>
      <p className="max-w-[660px] font-medium">{job.lead}</p>
      <ul className="max-w-[660px] text-muted">
        {job.duties.map((duty) => (
          <li key={duty} className="flex gap-3">
            <Icon
              name="check"
              size={20}
              strokeWidth={2.8}
              className="mt-1 flex-none text-accent sm:mt-1.5"
            />
            {duty}
          </li>
        ))}
      </ul>
    </div>
  );
}
