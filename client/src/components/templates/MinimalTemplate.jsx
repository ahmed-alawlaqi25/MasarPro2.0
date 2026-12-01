import { Globe, Link2, Mail, MapPin, Phone } from "lucide-react";

export default function MinimalTemplate({
  content,
  accentColor,
  t,
  presentLabel,
  hasEntryContent,
}) {
  const personal = content.personal;

  const hasExperience = content.experience.some((job) =>
    [
      job.position,
      job.company,
      job.location,
      job.startDate,
      job.endDate,
      ...job.highlights,
    ].some((value) => value.trim()),
  );
  const projects = content.projects.filter(hasEntryContent);
  const hasProjects = projects.length > 0;
  const education = content.education.filter(hasEntryContent);
  const hasEducation = education.length > 0;
  const skillGroups = content.skills
    .map((group) => ({
      ...group,
      parsedItems: group.items
        .split(/[,\n،]/)
        .map((item) => item.trim())
        .filter(Boolean),
    }))
    .filter((group) => group.parsedItems.length > 0);
  const hasSkills = skillGroups.length > 0;

  const contactItems = [
    personal.phone.trim() && {
      key: "phone",
      Icon: Phone,
      value: personal.phone.trim(),
      ltr: true,
    },
    personal.email.trim() && {
      key: "email",
      Icon: Mail,
      value: personal.email.trim(),
      ltr: true,
    },
    personal.website.trim() && {
      key: "website",
      Icon: Globe,
      value: personal.website.trim(),
      ltr: true,
      breakAll: true,
    },
    personal.linkedin.trim() && {
      key: "linkedin",
      Icon: Link2,
      value: personal.linkedin.trim(),
      ltr: true,
      breakAll: true,
    },
    personal.location.trim() && {
      key: "location",
      Icon: MapPin,
      value: personal.location.trim(),
      ltr: false,
    },
  ].filter(Boolean);

  const sectionHeadingClass =
    "border-b border-slate-200 pb-1.5 mb-3 text-[11px] font-bold text-slate-800 ltr:uppercase ltr:tracking-[0.22em]";

  return (
    <div className="font-sans text-[#111827]">
      {/* HEADER: Clean split header with dark name, accent title, and icon contact list */}
      <header className="flex flex-wrap items-start justify-between gap-4 pb-3">
        <div className="min-w-0 flex-1">
          <h1 className="break-words text-2xl font-bold leading-tight tracking-tight text-slate-900 md:text-[26px]">
            {personal.fullName.trim() || t("yourNameLabel")}
          </h1>
          {personal.professionalTitle.trim() && (
            <p
              style={{ color: accentColor }}
              className="mt-1 break-words text-xs font-medium md:text-[13px]"
            >
              {personal.professionalTitle}
            </p>
          )}
        </div>

        {contactItems.length > 0 && (
          <ul className="max-w-full shrink-0 space-y-1 text-[11px] text-slate-700">
            {contactItems.map(({ key, Icon, value, ltr, breakAll }) => (
              <li key={key} className="flex items-center gap-2">
                <Icon
                  size={11}
                  className="shrink-0 text-slate-800"
                  aria-hidden="true"
                />
                <span className={breakAll ? "break-all" : "break-words"}>
                  {ltr ? <bdi dir="ltr">{value}</bdi> : value}
                </span>
              </li>
            ))}
          </ul>
        )}
      </header>

      {/* PROFESSIONAL SUMMARY */}
      {content.summary.trim() && (
        <section className="mt-5">
          <h2 className={sectionHeadingClass}>
            {t("professionalSummarySection")}
          </h2>
          <p className="whitespace-pre-wrap break-words text-[11px] leading-relaxed text-slate-700">
            {content.summary}
          </p>
        </section>
      )}

      {/* EXPERIENCE */}
      {hasExperience && (
        <section className="mt-5">
          <h2 className={sectionHeadingClass}>
            {t("professionalExperienceSection")}
          </h2>

          <div className="space-y-4">
            {content.experience.map((job) => {
              const highlights = job.highlights.filter((line) => line.trim());
              const dates = [
                job.startDate,
                job.isCurrent ? presentLabel : job.endDate,
              ]
                .filter(Boolean)
                .join(" - ");
              const hasDetails = [
                job.position,
                job.company,
                job.location,
                job.startDate,
                job.endDate,
                ...highlights,
              ].some((value) => value.trim());
              if (!hasDetails) return null;

              const title = job.position || job.company;
              const subtitle = job.position
                ? [job.company, job.location].filter(Boolean).join(" - ")
                : job.location;

              return (
                <article key={job.id} className="break-words">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3
                      style={{ color: accentColor }}
                      className="text-xs font-semibold leading-snug"
                    >
                      {title}
                    </h3>
                    {dates && (
                      <span className="text-[11px] text-slate-400">
                        <bdi dir="ltr">{dates}</bdi>
                      </span>
                    )}
                  </div>

                  {subtitle && (
                    <p className="mt-0.5 text-[11px] text-slate-500">
                      {subtitle}
                    </p>
                  )}

                  {highlights.length > 0 && (
                    <ul className="mt-1.5 list-disc space-y-1 ps-4 text-[11px] leading-relaxed text-slate-700">
                      {highlights.map((line, index) => (
                        <li key={index} className="ps-0.5">
                          {line}
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* EDUCATION */}
      {hasEducation && (
        <section className="mt-5">
          <h2 className={sectionHeadingClass}>{t("educationLabel")}</h2>

          <div className="space-y-3.5">
            {education.map((entry) => {
              const dates = [
                entry.startDate,
                entry.isCurrent ? presentLabel : entry.endDate,
              ]
                .filter(Boolean)
                .join(" - ");
              const title = entry.qualification || entry.institution;
              const subtitle = [
                entry.qualification ? entry.institution : "",
                entry.location,
              ]
                .filter(Boolean)
                .join(" - ");

              return (
                <article key={entry.id} className="break-words">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3
                      style={{ color: accentColor }}
                      className="text-xs font-semibold leading-snug"
                    >
                      {title}
                    </h3>
                    {dates && (
                      <span className="text-[11px] text-slate-400">
                        <bdi dir="ltr">{dates}</bdi>
                      </span>
                    )}
                  </div>

                  {subtitle && (
                    <p className="mt-0.5 text-[11px] text-slate-500">
                      {subtitle}
                    </p>
                  )}

                  {entry.description.trim() && (
                    <ul className="mt-1.5 list-disc space-y-0.5 ps-4 text-[11px] leading-relaxed text-slate-700">
                      {entry.description
                        .split("\n")
                        .map((line) => line.trim())
                        .filter(Boolean)
                        .map((line, index) => (
                          <li key={index} className="ps-0.5">
                            {line}
                          </li>
                        ))}
                    </ul>
                  )}
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* PROJECTS */}
      {hasProjects && (
        <section className="mt-5">
          <h2 className={sectionHeadingClass}>{t("projectsLabel")}</h2>

          <div className="space-y-3.5">
            {projects.map((project) => {
              const dates = [
                project.startDate,
                project.isCurrent ? presentLabel : project.endDate,
              ]
                .filter(Boolean)
                .join(" - ");

              return (
                <article key={project.id} className="break-words">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3
                      style={{ color: accentColor }}
                      className="text-xs font-semibold leading-snug"
                    >
                      {project.name}
                    </h3>
                    {dates && (
                      <span className="text-[11px] text-slate-400">
                        <bdi dir="ltr">{dates}</bdi>
                      </span>
                    )}
                  </div>

                  {(project.role || project.url.trim()) && (
                    <p className="mt-0.5 text-[11px] text-slate-500">
                      {project.role}
                      {project.role && project.url.trim() && " - "}
                      {project.url.trim() && (
                        <span
                          style={{ color: accentColor }}
                          className="break-all"
                        >
                          <bdi dir="ltr">{project.url}</bdi>
                        </span>
                      )}
                    </p>
                  )}

                  {project.description.trim() && (
                    <ul className="mt-1.5 list-disc space-y-0.5 ps-4 text-[11px] leading-relaxed text-slate-700">
                      {project.description
                        .split("\n")
                        .map((line) => line.trim())
                        .filter(Boolean)
                        .map((line, index) => (
                          <li key={index} className="ps-0.5">
                            {line}
                          </li>
                        ))}
                    </ul>
                  )}
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* SKILLS: Clean 2-column grid */}
      {hasSkills && (
        <section className="mt-5">
          <h2 className={sectionHeadingClass}>{t("skillsSectionTitle")}</h2>

          <div className="grid grid-cols-1 gap-x-8 gap-y-2 text-[11px] sm:grid-cols-2">
            {skillGroups.map((group) => (
              <div
                key={group.id}
                className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] items-baseline gap-x-3 break-words"
              >
                {group.category.trim() ? (
                  <>
                    <span className="font-semibold text-slate-800">
                      {group.category.trim()}
                    </span>
                    <span className="text-slate-500">
                      {group.parsedItems.join(", ")}
                    </span>
                  </>
                ) : (
                  <span className="col-span-2 text-slate-700">
                    {group.parsedItems.join(", ")}
                  </span>
                )}
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
