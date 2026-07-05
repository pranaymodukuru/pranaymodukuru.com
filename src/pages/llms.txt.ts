import type { APIRoute } from "astro";
import {
  personal,
  about,
  experience,
  education,
  awards,
  skills,
  projects,
  certifications,
  social,
  hobbies,
} from "../data/profile";

const strip = (html: string) => html.replace(/<[^>]+>/g, "");

const lines: string[] = [
  `# ${personal.name}`,
  "",
  `> ${personal.title}, ${personal.location}, Germany. ${strip(about.detail)}`,
  "",
  `- Email: ${personal.email}`,
  ...social.map((s) => `- ${s.platform}: ${s.href}`),
  "",
  "## Experience",
  "",
  ...experience.flatMap((company) =>
    company.roles.flatMap((role) => [
      `### ${role.title} — ${company.name}, ${company.location} (${role.period})`,
      "",
      ...role.bullets.map((b) => `- ${b}`),
      ...(role.patents?.flatMap((p) => [
        `- Patent: ${p.label} — ${p.title} (${p.href})`,
      ]) ?? []),
      "",
    ])
  ),
  "## Education",
  "",
  ...education.map(
    (d) =>
      `- ${d.type} ${d.degree}, ${d.school}, ${d.location} (${d.period}), grade ${d.grade}`
  ),
  "",
  "## Skills",
  "",
  ...skills.map((g) => `- ${g.category}: ${g.items.join(", ")}`),
  "",
  "## Projects",
  "",
  ...projects.flatMap((p) => [
    `### ${p.title} (${p.subtitle})${p.status ? ` — ${p.status}` : ""}`,
    "",
    p.description,
    ...(p.link ? [`Repository: ${p.link}`] : []),
    "",
  ]),
  "## Certifications",
  "",
  ...certifications.map((c) => `- ${c.name} — ${c.issuer}, ${c.date}`),
  "",
  "## Volunteering & Awards",
  "",
  ...awards.map((a) => `- ${a}`),
  "",
  "## After Hours",
  "",
  `${hobbies.bio} Also plays ${hobbies.sports.map((s) => s.name.toLowerCase()).join(" and ")}. Travel film at ${hobbies.instagramHref}`,
  "",
];

export const GET: APIRoute = () =>
  new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
