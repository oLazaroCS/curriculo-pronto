import type { ReactNode } from "react";
import {
  Code2,
  Globe2,
  Link2,
  Mail,
  MapPin,
  Network,
  Phone,
  type LucideIcon,
} from "lucide-react";
import type { ResumeData, ResumeSection } from "@/types/resume";
import { formatMonthYear } from "@/utils/resume";

export type PreviewVariant =
  "classic" | "professional" | "modern" | "minimal" | "creative" | "ats";

interface ResumeTemplateDocumentProps {
  data: ResumeData;
  variant: PreviewVariant;
}

const sectionTitles: Record<ResumeSection, string> = {
  profile: "Perfil profissional",
  experience: "Experiência profissional",
  education: "Formação acadêmica",
  technicalSkills: "Competências técnicas",
  softSkills: "Competências comportamentais",
  courses: "Cursos",
  certifications: "Certificações",
  languages: "Idiomas",
  projects: "Projetos",
  volunteerWork: "Trabalho voluntário",
  awards: "Prêmios e reconhecimentos",
  publications: "Publicações",
  additionalInformation: "Informações adicionais",
};

function cleanUrl(url: string) {
  return url.replace(/^https?:\/\//, "").replace(/\/$/, "");
}

function DateRange({
  start,
  end,
  current,
}: {
  start: string;
  end: string;
  current?: boolean;
}) {
  if (!start && !end) return null;
  return (
    <span className="resume-date">
      {formatMonthYear(start)}
      {start && (end || current) ? " — " : ""}
      {current ? "Atual" : formatMonthYear(end)}
    </span>
  );
}

function Section({
  title,
  children,
  className = "",
}: {
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={`template-section ${className}`}>
      <h3>{title}</h3>
      <div className="template-section-content">{children}</div>
    </section>
  );
}

export function ResumeTemplateDocument({ data, variant }: ResumeTemplateDocumentProps) {
  const color =
    data.customization.colorId === "forest"
      ? "#245548"
      : data.customization.colorId === "violet"
        ? "#5b4bc4"
        : data.customization.colorId === "blue"
          ? "#2b63b7"
          : data.customization.colorId === "coral"
            ? "#ca554d"
            : data.customization.colorId === "plum"
              ? "#733f70"
              : data.customization.colorId === "graphite"
                ? "#34383f"
                : data.customization.colorId === "black"
                  ? "#17191d"
                  : "#25324a";

  const enabled = new Set(data.customization.enabledSections);
  const contacts: Array<{
    value: string;
    label: string;
    href?: string;
    icon: LucideIcon;
  }> = [
    {
      value: data.personalInfo.email,
      label: "E-mail",
      href: data.personalInfo.email ? `mailto:${data.personalInfo.email}` : undefined,
      icon: Mail,
    },
    {
      value: data.personalInfo.phone,
      label: "Telefone",
      href: data.personalInfo.phone ? `tel:${data.personalInfo.phone}` : undefined,
      icon: Phone,
    },
    {
      value: data.personalInfo.location,
      label: "Localização",
      icon: MapPin,
    },
    {
      value: data.personalInfo.linkedin,
      label: "LinkedIn",
      href: data.personalInfo.linkedin,
      icon: Network,
    },
    {
      value: data.personalInfo.github,
      label: "GitHub",
      href: data.personalInfo.github,
      icon: Code2,
    },
    {
      value: data.personalInfo.website,
      label: "Site ou portfólio",
      href: data.personalInfo.website,
      icon: Globe2,
    },
    ...data.personalInfo.otherLinks.map((link) => ({
      value: link.url,
      label: link.label || "Link profissional",
      href: link.url,
      icon: Link2,
    })),
  ].filter((contact) => Boolean(contact.value));

  const sectionContent: Record<ResumeSection, ReactNode | null> = {
    profile:
      data.profileMode === "summary" && data.summary ? (
        <p>{data.summary}</p>
      ) : data.profileMode === "objective" && data.objective ? (
        <p>{data.objective}</p>
      ) : null,
    experience: data.experiences.length ? (
      <div className="template-list">
        {data.experiences.map((item) => (
          <article className="template-item" key={item.id}>
            <div className="template-item-heading">
              <strong>{item.role}</strong>
              <DateRange
                start={item.startDate}
                end={item.endDate}
                current={item.isCurrent}
              />
            </div>
            <b>{[item.company, item.location].filter(Boolean).join(" · ")}</b>
            {item.description && <p>{item.description}</p>}
            {item.achievements && (
              <p className="template-achievement">{item.achievements}</p>
            )}
          </article>
        ))}
      </div>
    ) : null,
    education: data.education.length ? (
      <div className="template-list">
        {data.education.map((item) => (
          <article className="template-item" key={item.id}>
            <div className="template-item-heading">
              <strong>{item.course}</strong>
              <DateRange
                start={item.startDate}
                end={item.endDate}
                current={item.isCurrent}
              />
            </div>
            <b>{[item.institution, item.location].filter(Boolean).join(" · ")}</b>
            {item.degreeLevel && <span>{item.degreeLevel}</span>}
            {item.description && <p>{item.description}</p>}
          </article>
        ))}
      </div>
    ) : null,
    technicalSkills: data.technicalSkills.length ? (
      <div className="template-tags">
        {data.technicalSkills.map((skill) => (
          <span key={skill.id}>{skill.name}</span>
        ))}
      </div>
    ) : null,
    softSkills: data.softSkills.length ? (
      <div className="template-tags">
        {data.softSkills.map((skill) => (
          <span key={skill.id}>{skill.name}</span>
        ))}
      </div>
    ) : null,
    courses: data.courses.length ? (
      <div className="template-list compact-list">
        {data.courses.map((item) => (
          <article className="template-item" key={item.id}>
            <div className="template-item-heading">
              <strong>{item.name}</strong>
              <span className="resume-date">{formatMonthYear(item.completionDate)}</span>
            </div>
            <b>{[item.institution, item.workload].filter(Boolean).join(" · ")}</b>
            {item.description && <p>{item.description}</p>}
          </article>
        ))}
      </div>
    ) : null,
    certifications: data.certifications.length ? (
      <div className="template-list compact-list">
        {data.certifications.map((item) => (
          <article className="template-item" key={item.id}>
            <div className="template-item-heading">
              <strong>{item.name}</strong>
              <span className="resume-date">{formatMonthYear(item.issueDate)}</span>
            </div>
            <b>{item.issuer}</b>
            {item.credentialUrl && (
              <a href={item.credentialUrl}>{cleanUrl(item.credentialUrl)}</a>
            )}
            {item.description && <p>{item.description}</p>}
          </article>
        ))}
      </div>
    ) : null,
    languages: data.languages.length ? (
      <div className="language-list">
        {data.languages.map((item) => (
          <span key={item.id}>
            <strong>{item.name}</strong> — {item.proficiency}
          </span>
        ))}
      </div>
    ) : null,
    projects: data.projects.length ? (
      <div className="template-list">
        {data.projects.map((item) => (
          <article className="template-item" key={item.id}>
            <div className="template-item-heading">
              <strong>{item.name}</strong>
              <DateRange start={item.startDate} end={item.endDate} />
            </div>
            {item.role && <b>{item.role}</b>}
            {item.url && <a href={item.url}>{cleanUrl(item.url)}</a>}
            {item.description && <p>{item.description}</p>}
          </article>
        ))}
      </div>
    ) : null,
    volunteerWork: data.volunteerWork.length ? (
      <div className="template-list">
        {data.volunteerWork.map((item) => (
          <article className="template-item" key={item.id}>
            <div className="template-item-heading">
              <strong>{item.role}</strong>
              <DateRange start={item.startDate} end={item.endDate} />
            </div>
            <b>{item.organization}</b>
            {item.description && <p>{item.description}</p>}
          </article>
        ))}
      </div>
    ) : null,
    awards: data.awards.length ? (
      <div className="template-list compact-list">
        {data.awards.map((item) => (
          <article className="template-item" key={item.id}>
            <div className="template-item-heading">
              <strong>{item.title}</strong>
              <span className="resume-date">{formatMonthYear(item.date)}</span>
            </div>
            <b>{item.issuer}</b>
            {item.description && <p>{item.description}</p>}
          </article>
        ))}
      </div>
    ) : null,
    publications: data.publications.length ? (
      <div className="template-list compact-list">
        {data.publications.map((item) => (
          <article className="template-item" key={item.id}>
            <div className="template-item-heading">
              <strong>{item.title}</strong>
              <span className="resume-date">{formatMonthYear(item.date)}</span>
            </div>
            <b>{item.publisher}</b>
            {item.url && <a href={item.url}>{cleanUrl(item.url)}</a>}
            {item.description && <p>{item.description}</p>}
          </article>
        ))}
      </div>
    ) : null,
    additionalInformation: data.additionalInformation ? (
      <p>{data.additionalInformation}</p>
    ) : null,
  };

  const sections = data.sectionOrder.filter(
    (section) => enabled.has(section) && sectionContent[section],
  );
  const sidebarSections =
    variant === "modern" || variant === "creative"
      ? new Set<ResumeSection>([
          "technicalSkills",
          "softSkills",
          "languages",
          "courses",
          "certifications",
        ])
      : new Set<ResumeSection>();

  return (
    <article
      className={`resume-template resume-template-${variant}`}
      style={
        {
          "--resume-accent": color,
          fontFamily: data.customization.fontFamily,
        } as React.CSSProperties
      }
    >
      <header className="template-header">
        {data.personalInfo.photo &&
          (variant === "professional" ||
            variant === "modern" ||
            variant === "creative") && (
            <div className="template-photo-frame">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="template-photo"
                src={data.personalInfo.photo.dataUrl}
                alt={`Foto de ${data.personalInfo.fullName || "perfil"}`}
                style={{
                  objectPosition: `${data.personalInfo.photo.positionX}% ${data.personalInfo.photo.positionY}%`,
                  transform: `scale(${data.personalInfo.photo.zoom})`,
                }}
              />
            </div>
          )}
        <div className="template-identity">
          <h2>{data.personalInfo.fullName || "Seu nome completo"}</h2>
          <p>
            {data.personalInfo.professionalTitle ||
              "Seu título profissional aparece aqui"}
          </p>
        </div>
      </header>

      {contacts.length > 0 && (
        <div className="template-contact">
          {contacts.map(({ value, label, href, icon: Icon }) =>
            href ? (
              <a href={href} key={`${label}-${value}`} aria-label={`${label}: ${value}`}>
                <Icon size={11} strokeWidth={1.9} aria-hidden="true" />
                <span>{cleanUrl(value)}</span>
              </a>
            ) : (
              <span key={`${label}-${value}`} aria-label={`${label}: ${value}`}>
                <Icon size={11} strokeWidth={1.9} aria-hidden="true" />
                <span>{value}</span>
              </span>
            ),
          )}
        </div>
      )}

      {sidebarSections.size ? (
        <div className="template-columns">
          <div className="template-main-column">
            {sections
              .filter((section) => !sidebarSections.has(section))
              .map((section) => (
                <Section title={sectionTitles[section]} key={section}>
                  {sectionContent[section]}
                </Section>
              ))}
          </div>
          <aside className="template-side-column">
            {sections
              .filter((section) => sidebarSections.has(section))
              .map((section) => (
                <Section title={sectionTitles[section]} key={section}>
                  {sectionContent[section]}
                </Section>
              ))}
          </aside>
        </div>
      ) : (
        sections.map((section) => (
          <Section title={sectionTitles[section]} key={section}>
            {sectionContent[section]}
          </Section>
        ))
      )}
    </article>
  );
}
