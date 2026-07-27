import {
  Document,
  Image,
  Link,
  Page,
  Path,
  StyleSheet,
  Svg,
  Text,
  View,
} from "@react-pdf/renderer";
import type { ReactNode } from "react";
import type { ResumeData, ResumeSection } from "@/types/resume";
import { formatMonthYear } from "@/utils/resume";

export type PdfVariant =
  "classic" | "professional" | "modern" | "minimal" | "creative" | "ats";

const titles: Record<ResumeSection, string> = {
  profile: "PERFIL PROFISSIONAL",
  experience: "EXPERIÊNCIA PROFISSIONAL",
  education: "FORMAÇÃO ACADÊMICA",
  technicalSkills: "COMPETÊNCIAS TÉCNICAS",
  softSkills: "COMPETÊNCIAS COMPORTAMENTAIS",
  courses: "CURSOS",
  certifications: "CERTIFICAÇÕES",
  languages: "IDIOMAS",
  projects: "PROJETOS",
  volunteerWork: "TRABALHO VOLUNTÁRIO",
  awards: "PRÊMIOS E RECONHECIMENTOS",
  publications: "PUBLICAÇÕES",
  additionalInformation: "INFORMAÇÕES ADICIONAIS",
};

function colorFor(data: ResumeData) {
  const colors: Record<string, string> = {
    ink: "#25324a",
    navy: "#24446c",
    forest: "#245548",
    violet: "#5b4bc4",
    blue: "#2b63b7",
    graphite: "#34383f",
    coral: "#ca554d",
    plum: "#733f70",
    black: "#17191d",
  };
  return colors[data.customization.colorId] ?? colors.ink;
}

function pdfFont(font: ResumeData["customization"]["fontFamily"]) {
  if (font === "Georgia" || font === "Times New Roman") return "Times-Roman";
  return "Helvetica";
}

function range(start: string, end: string, current = false) {
  if (!start && !end) return "";
  const separator = start && (end || current) ? " — " : "";
  return `${formatMonthYear(start)}${separator}${current ? "Atual" : formatMonthYear(end)}`;
}

function displayUrl(url: string) {
  return url.replace(/^https?:\/\//, "").replace(/\/$/, "");
}

type ContactIconName = "mail" | "phone" | "location" | "network" | "web" | "link";

const contactIconPaths: Record<ContactIconName, string> = {
  mail: "M3 5h18v14H3z M3 6l9 7 9-7",
  phone:
    "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.69 2.8a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.28-1.28a2 2 0 0 1 2.11-.45c.9.33 1.84.56 2.8.69A2 2 0 0 1 22 16.92z",
  location:
    "M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0z M12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
  network:
    "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z M2 9h4v12H2z M4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
  web: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z M2 12h20 M12 2a15 15 0 0 1 0 20 M12 2a15 15 0 0 0 0 20",
  link: "M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71 M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71",
};

function PdfContactIcon({
  name,
  color,
  style,
}: {
  name: ContactIconName;
  color: string;
  style: ReturnType<typeof createStyles>["contactIcon"];
}) {
  return (
    <Svg viewBox="0 0 24 24" style={style}>
      <Path
        d={contactIconPaths[name]}
        stroke={color}
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </Svg>
  );
}

interface PdfSectionProps {
  title: string;
  children: ReactNode;
  styles: ReturnType<typeof createStyles>;
}

function PdfSection({ title, children, styles }: PdfSectionProps) {
  return (
    <View style={styles.section}>
      <View style={styles.sectionHeading} minPresenceAhead={34}>
        <Text style={styles.sectionTitle}>{title}</Text>
      </View>
      {children}
    </View>
  );
}

function createStyles(data: ResumeData, variant: PdfVariant) {
  const accent = colorFor(data);
  const isAts = variant === "ats";
  const isMinimal = variant === "minimal";
  const isCreative = variant === "creative";
  const isModern = variant === "modern";
  const hasColumns = isModern || isCreative;

  return StyleSheet.create({
    page: {
      paddingTop: isAts ? 36 : 40,
      paddingBottom: 38,
      paddingHorizontal: isAts ? 38 : 42,
      backgroundColor: "#ffffff",
      color: "#29303a",
      fontFamily: pdfFont(data.customization.fontFamily),
      fontSize: 9.2,
      lineHeight: 1.42,
    },
    header: {
      flexDirection: "row",
      alignItems: "center",
      gap: 14,
      paddingBottom: 13,
      borderBottomWidth: isMinimal ? 0.5 : isCreative ? 4 : 1.5,
      borderBottomColor: accent,
      backgroundColor: isCreative ? accent : "#ffffff",
      marginHorizontal: isCreative ? -42 : 0,
      marginTop: isCreative ? -40 : 0,
      paddingHorizontal: isCreative ? 42 : 0,
      paddingTop: isCreative ? 28 : 0,
    },
    photoFrame: {
      width: 54,
      height: 54,
      borderRadius: isCreative ? 8 : 27,
      overflow: "hidden",
      backgroundColor: "#ececf2",
    },
    photo: {
      width: 54,
      height: 54,
      objectFit: "cover",
    },
    identity: {
      flexGrow: 1,
      minWidth: 0,
      justifyContent: "center",
    },
    name: {
      color: isCreative ? "#ffffff" : isAts ? "#111111" : accent,
      fontFamily:
        variant === "classic" || variant === "minimal"
          ? "Times-Roman"
          : pdfFont(data.customization.fontFamily),
      fontSize: isAts ? 20 : isCreative ? 25 : 23,
      fontWeight: 700,
      letterSpacing: -0.4,
      lineHeight: 1.18,
    },
    role: {
      color: isCreative ? "#f5f3ff" : "#626978",
      fontSize: 10.5,
      lineHeight: 1.3,
    },
    roleRow: {
      minHeight: 14,
      marginTop: 5,
    },
    contact: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: 7,
      paddingVertical: 9,
      borderBottomWidth: 0.5,
      borderBottomColor: "#dedfe5",
      fontSize: 7.7,
      color: "#555c6b",
    },
    contactItem: {
      flexDirection: "row",
      alignItems: "center",
      gap: 3,
      minHeight: 11,
    },
    contactIcon: {
      width: 8,
      height: 8,
    },
    contactText: {
      color: "#555c6b",
      fontSize: 7.7,
      lineHeight: 1,
    },
    contactLink: {
      color: accent,
      textDecoration: "none",
      fontSize: 7.7,
      lineHeight: 1,
    },
    columns: {
      flexDirection: "row",
      gap: 24,
    },
    mainColumn: {
      width: hasColumns ? "64%" : "100%",
    },
    sideColumn: {
      width: "36%",
      marginRight: -2,
      paddingLeft: 12,
      borderLeftWidth: 1,
      borderLeftColor: "#dedfe8",
    },
    section: {
      marginTop: isAts ? 13 : 16,
    },
    sectionHeading: {
      paddingBottom: 4,
      marginBottom: 6,
      borderBottomWidth: isAts || isMinimal ? 0.5 : 1,
      borderBottomColor: isAts ? "#888888" : accent,
    },
    sectionTitle: {
      color: isAts ? "#111111" : accent,
      fontSize: 9,
      fontWeight: 700,
      letterSpacing: 0.65,
    },
    paragraph: {
      color: "#3f4652",
      fontSize: 9,
      lineHeight: 1.48,
    },
    item: {
      marginBottom: 9,
    },
    itemHeading: {
      flexDirection: "row",
      justifyContent: "space-between",
      gap: 12,
    },
    itemTitle: {
      flexGrow: 1,
      minWidth: 0,
      color: "#252b36",
      fontSize: 9.4,
      fontWeight: 700,
    },
    itemDate: {
      flexShrink: 0,
      color: "#737987",
      fontSize: 7.6,
    },
    itemMeta: {
      marginTop: 2,
      color: "#606775",
      fontSize: 8.2,
      fontWeight: 700,
    },
    itemBody: {
      marginTop: 3,
      color: "#3f4652",
      fontSize: 8.8,
      lineHeight: 1.45,
    },
    achievement: {
      marginTop: 3,
      paddingLeft: 7,
      borderLeftWidth: 1.5,
      borderLeftColor: accent,
      color: "#3f4652",
      fontSize: 8.8,
      lineHeight: 1.45,
    },
    tags: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: 5,
    },
    tag: {
      paddingVertical: 3,
      paddingHorizontal: 6,
      borderRadius: 3,
      backgroundColor: isAts ? "#f2f2f2" : "#f0eff9",
      color: isAts ? "#222222" : accent,
      fontSize: 7.8,
    },
    language: {
      marginBottom: 4,
      color: "#343b47",
      fontSize: 8.7,
    },
    footer: {
      position: "absolute",
      right: 38,
      bottom: 20,
      color: "#9296a2",
      fontSize: 7,
    },
  });
}

export function PdfResumeDocument({
  data,
  variant,
}: {
  data: ResumeData;
  variant: PdfVariant;
}) {
  const styles = createStyles(data, variant);
  const accent = colorFor(data);
  const enabled = new Set(data.customization.enabledSections);
  const supportsPhoto =
    variant !== "classic" && variant !== "minimal" && variant !== "ats";
  const contactItems: Array<{
    value: string;
    href?: string;
    icon: ContactIconName;
  }> = [
    {
      value: data.personalInfo.email,
      href: data.personalInfo.email ? `mailto:${data.personalInfo.email}` : undefined,
      icon: "mail",
    },
    {
      value: data.personalInfo.phone,
      href: data.personalInfo.phone ? `tel:${data.personalInfo.phone}` : undefined,
      icon: "phone",
    },
    {
      value: data.personalInfo.location,
      icon: "location",
    },
    {
      value: data.personalInfo.linkedin,
      href: data.personalInfo.linkedin,
      icon: "network",
    },
    {
      value: data.personalInfo.github,
      href: data.personalInfo.github,
      icon: "link",
    },
    {
      value: data.personalInfo.website,
      href: data.personalInfo.website,
      icon: "web",
    },
    ...data.personalInfo.otherLinks.map((item) => ({
      value: item.url,
      href: item.url,
      icon: "link" as const,
    })),
  ];
  const contacts = contactItems.filter((contact) => Boolean(contact.value));

  const blocks: Record<ResumeSection, ReactNode | null> = {
    profile:
      data.profileMode === "summary" && data.summary ? (
        <Text style={styles.paragraph} orphans={2} widows={2}>
          {data.summary}
        </Text>
      ) : data.profileMode === "objective" && data.objective ? (
        <Text style={styles.paragraph} orphans={2} widows={2}>
          {data.objective}
        </Text>
      ) : null,
    experience: data.experiences.length ? (
      <>
        {data.experiences.map((item) => {
          const allowWrap = item.description.length + item.achievements.length > 1150;
          return (
            <View style={styles.item} key={item.id} wrap={allowWrap}>
              <View style={styles.itemHeading} minPresenceAhead={20}>
                <Text style={styles.itemTitle}>{item.role}</Text>
                <Text style={styles.itemDate}>
                  {range(item.startDate, item.endDate, item.isCurrent)}
                </Text>
              </View>
              <Text style={styles.itemMeta}>
                {[item.company, item.location].filter(Boolean).join(" · ")}
              </Text>
              {item.description && (
                <Text style={styles.itemBody} orphans={2} widows={2}>
                  {item.description}
                </Text>
              )}
              {item.achievements && (
                <Text style={styles.achievement} orphans={2} widows={2}>
                  {item.achievements}
                </Text>
              )}
            </View>
          );
        })}
      </>
    ) : null,
    education: data.education.length ? (
      <>
        {data.education.map((item) => (
          <View style={styles.item} key={item.id} wrap={false}>
            <View style={styles.itemHeading}>
              <Text style={styles.itemTitle}>{item.course}</Text>
              <Text style={styles.itemDate}>
                {range(item.startDate, item.endDate, item.isCurrent)}
              </Text>
            </View>
            <Text style={styles.itemMeta}>
              {[item.institution, item.location].filter(Boolean).join(" · ")}
            </Text>
            {item.degreeLevel && <Text style={styles.itemBody}>{item.degreeLevel}</Text>}
            {item.description && <Text style={styles.itemBody}>{item.description}</Text>}
          </View>
        ))}
      </>
    ) : null,
    technicalSkills: data.technicalSkills.length ? (
      <View style={styles.tags}>
        {data.technicalSkills.map((skill) => (
          <Text style={styles.tag} key={skill.id}>
            {skill.name}
          </Text>
        ))}
      </View>
    ) : null,
    softSkills: data.softSkills.length ? (
      <View style={styles.tags}>
        {data.softSkills.map((skill) => (
          <Text style={styles.tag} key={skill.id}>
            {skill.name}
          </Text>
        ))}
      </View>
    ) : null,
    courses: data.courses.length ? (
      <>
        {data.courses.map((item) => (
          <View style={styles.item} key={item.id} wrap={false}>
            <View style={styles.itemHeading}>
              <Text style={styles.itemTitle}>{item.name}</Text>
              <Text style={styles.itemDate}>{formatMonthYear(item.completionDate)}</Text>
            </View>
            <Text style={styles.itemMeta}>
              {[item.institution, item.workload].filter(Boolean).join(" · ")}
            </Text>
            {item.description && <Text style={styles.itemBody}>{item.description}</Text>}
          </View>
        ))}
      </>
    ) : null,
    certifications: data.certifications.length ? (
      <>
        {data.certifications.map((item) => (
          <View style={styles.item} key={item.id} wrap={false}>
            <View style={styles.itemHeading}>
              <Text style={styles.itemTitle}>{item.name}</Text>
              <Text style={styles.itemDate}>{formatMonthYear(item.issueDate)}</Text>
            </View>
            <Text style={styles.itemMeta}>{item.issuer}</Text>
            {item.credentialUrl && (
              <Link src={item.credentialUrl} style={styles.contactLink}>
                {displayUrl(item.credentialUrl)}
              </Link>
            )}
            {item.description && <Text style={styles.itemBody}>{item.description}</Text>}
          </View>
        ))}
      </>
    ) : null,
    languages: data.languages.length ? (
      <>
        {data.languages.map((item) => (
          <Text style={styles.language} key={item.id}>
            {item.name} — {item.proficiency}
          </Text>
        ))}
      </>
    ) : null,
    projects: data.projects.length ? (
      <>
        {data.projects.map((item) => (
          <View style={styles.item} key={item.id} wrap={item.description.length > 850}>
            <View style={styles.itemHeading}>
              <Text style={styles.itemTitle}>{item.name}</Text>
              <Text style={styles.itemDate}>{range(item.startDate, item.endDate)}</Text>
            </View>
            {item.role && <Text style={styles.itemMeta}>{item.role}</Text>}
            {item.url && (
              <Link src={item.url} style={styles.contactLink}>
                {displayUrl(item.url)}
              </Link>
            )}
            {item.description && (
              <Text style={styles.itemBody} orphans={2} widows={2}>
                {item.description}
              </Text>
            )}
          </View>
        ))}
      </>
    ) : null,
    volunteerWork: data.volunteerWork.length ? (
      <>
        {data.volunteerWork.map((item) => (
          <View style={styles.item} key={item.id} wrap={false}>
            <View style={styles.itemHeading}>
              <Text style={styles.itemTitle}>{item.role}</Text>
              <Text style={styles.itemDate}>{range(item.startDate, item.endDate)}</Text>
            </View>
            <Text style={styles.itemMeta}>{item.organization}</Text>
            {item.description && <Text style={styles.itemBody}>{item.description}</Text>}
          </View>
        ))}
      </>
    ) : null,
    awards: data.awards.length ? (
      <>
        {data.awards.map((item) => (
          <View style={styles.item} key={item.id} wrap={false}>
            <View style={styles.itemHeading}>
              <Text style={styles.itemTitle}>{item.title}</Text>
              <Text style={styles.itemDate}>{formatMonthYear(item.date)}</Text>
            </View>
            <Text style={styles.itemMeta}>{item.issuer}</Text>
            {item.description && <Text style={styles.itemBody}>{item.description}</Text>}
          </View>
        ))}
      </>
    ) : null,
    publications: data.publications.length ? (
      <>
        {data.publications.map((item) => (
          <View style={styles.item} key={item.id} wrap={false}>
            <View style={styles.itemHeading}>
              <Text style={styles.itemTitle}>{item.title}</Text>
              <Text style={styles.itemDate}>{formatMonthYear(item.date)}</Text>
            </View>
            <Text style={styles.itemMeta}>{item.publisher}</Text>
            {item.url && (
              <Link src={item.url} style={styles.contactLink}>
                {displayUrl(item.url)}
              </Link>
            )}
            {item.description && <Text style={styles.itemBody}>{item.description}</Text>}
          </View>
        ))}
      </>
    ) : null,
    additionalInformation: data.additionalInformation ? (
      <Text style={styles.paragraph} orphans={2} widows={2}>
        {data.additionalInformation}
      </Text>
    ) : null,
  };

  const ordered = data.sectionOrder.filter(
    (section) => enabled.has(section) && blocks[section],
  );
  const sidebar = new Set<ResumeSection>(
    variant === "modern" || variant === "creative"
      ? ["technicalSkills", "softSkills", "languages", "courses", "certifications"]
      : [],
  );

  const renderSection = (section: ResumeSection) => (
    <PdfSection title={titles[section]} styles={styles} key={section}>
      {blocks[section]}
    </PdfSection>
  );

  return (
    <Document
      title={`Currículo de ${data.personalInfo.fullName || "profissional"}`}
      author={data.personalInfo.fullName || "Currículo Pronto"}
      subject="Currículo profissional"
      language="pt-BR"
    >
      <Page size="A4" style={styles.page} wrap>
        <View style={styles.header} fixed={false}>
          {supportsPhoto && data.personalInfo.photo && (
            <View style={styles.photoFrame}>
              {/* eslint-disable-next-line jsx-a11y/alt-text */}
              <Image src={data.personalInfo.photo.dataUrl} style={styles.photo} />
            </View>
          )}
          <View style={styles.identity}>
            <Text style={styles.name}>
              {data.personalInfo.fullName || "Seu nome completo"}
            </Text>
            <View style={styles.roleRow}>
              <Text style={styles.role}>{data.personalInfo.professionalTitle}</Text>
            </View>
          </View>
        </View>

        {contacts.length > 0 && (
          <View style={styles.contact}>
            {contacts.map((contact) => (
              <View style={styles.contactItem} key={`${contact.icon}-${contact.value}`}>
                <PdfContactIcon
                  name={contact.icon}
                  color={accent}
                  style={styles.contactIcon}
                />
                {contact.href ? (
                  <Link src={contact.href} style={styles.contactLink}>
                    {displayUrl(contact.value)}
                  </Link>
                ) : (
                  <Text style={styles.contactText}>{contact.value}</Text>
                )}
              </View>
            ))}
          </View>
        )}

        {sidebar.size ? (
          <View style={styles.columns}>
            <View style={styles.mainColumn}>
              {ordered.filter((section) => !sidebar.has(section)).map(renderSection)}
            </View>
            <View style={styles.sideColumn}>
              {ordered.filter((section) => sidebar.has(section)).map(renderSection)}
            </View>
          </View>
        ) : (
          ordered.map(renderSection)
        )}

        <Text
          style={styles.footer}
          fixed
          render={({ pageNumber, totalPages }) => `${pageNumber} / ${totalPages}`}
        />
      </Page>
    </Document>
  );
}
