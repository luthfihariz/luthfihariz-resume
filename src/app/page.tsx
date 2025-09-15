import React from 'react';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Luthfi Hariz - Senior Software Engineer, Fullstack',
  description: 'Full-stack software engineer with 11 years of experience delivering products from MVP to scale at startups and large tech companies.',
  keywords: 'Software Engineer, Fullstack Developer, React, Python, Django, TypeScript, Next.js',
  authors: [{ name: 'Luthfi Hariz' }],
  creator: 'Luthfi Hariz',
  openGraph: {
    title: 'Luthfi Hariz - Senior Software Engineer',
    description: 'Full-stack software engineer with 11 years of experience',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary',
    title: 'Luthfi Hariz - Senior Software Engineer',
    description: 'Full-stack software engineer with 11 years of experience',
  },
  robots: {
    index: true,
    follow: true,
  },
};

const experiences = [
  {
    company: "WeLysn",
    location: "Remote (Australia)",
    position: "Senior Software Engineer, Fullstack",
    period: "Feb 2025 - Present",
    achievements: [
      "Built an Australian mental-health platform with TypeScript, Next.js, tRPC, Supabase, and Vercel, collaborating with teams across Indonesia and Australia.",
      "Led a data migration, solving complex decryption issues with Python and Flask, enabling seamless onboarding to a new, more maintainable platform.",
      "Optimized PostgreSQL performance by switching to node-postgres with Supavisor, reducing peak connections by 50% and eliminating timeouts, validated via k6 load testing.",
      "Coordinated with the product & design team to launch Manager Assist, refactoring booking & payment flows into a pluggable architecture, cutting new service-type rollout time by 70%."
    ]
  },
  {
    company: "SPUN Global",
    location: "Jakarta",
    position: "Principal Engineer",
    period: "Jan 2024 - Feb 2025",
    achievements: [
      "Architected foundational stack of an online visa platform (Python, Django, Next.js, PostgreSQL, GCP) and delivered MVP in 2 months, with a distributed team (Indonesia, Singapore, and Europe), contributing in securing follow-on funding.",
      "Cut cloud costs by 75% by leading migration from GCP to AWS.",
      "Built Whatsapp chatbot (Python, DialogFlow CX), reducing CS workload by 30% and increasing conversion up to 15% by guiding users to the right visas.",
      "Led the document extraction & reusability services with Python + DocumentAI, reducing customer application form-filling from 4+ hrs to 20–40 mins."
    ]
  },
  {
    company: "GudangAda",
    location: "Remote (Indonesia & Pakistan)",
    position: "Engineering Manager, Sales App",
    period: "Jan 2022 - Sep 2023",
    achievements: [
      "Managed a multinational team (3 backend, 1 mobile, 1 QA) for an internal sales app in a B2B marketplace platform, built with Django, Kotlin/Android, and AWS.",
      "Reduced AWS spend by 20% via query optimization and caching, enabling RDS and Elasticache downsizing.",
      "Cut monthly sales team restructuring on-call burden by 60% (40 to 16 hrs) through data model redesign, migration from old service, and low-code automation (Retool) with real-time alerts (Metabase + Slack), enabling sales to resume work immediately."
    ]
  },
  {
    company: "GudangAda",
    location: "Remote (Indonesia & Pakistan)", 
    position: "Software Engineer, Marketplace",
    period: "Mar 2021 - Dec 2021",
    achievements: [
      "Streamlined promotional page management by integrating a headless CMS (Contentful) with caching, ensuring sub-500ms API response times using Django caching and Voucherify.",
      "Promoted after successfully leading a 3-month delivery of a new sales mobile app, including complex data migration implementing event-driven data synchronization across services using AWS SQS and EventBridge, capable of handling up to 20K concurrent events."
    ]
  },
  {
    company: "Lifepack.id",
    location: "Remote (Indonesia)",
    position: "Tech Lead",
    period: "Jun 2019 - Mar 2021",
    achievements: [
      "Collaborated with co-founders to develop the MVP of a mobile app for a health-tech startup in 2 months, later managing 5 apps for patients, doctors, and partners, built with Kotlin, Swift, Javascript, React & React Native.",
      "Led refactoring initiative to component-based approach view in Android & iOS apps, resulting in increased test coverage by 15% and development speed by 20%.",
      "Hired and grew the mobile and web engineering team, up to 9 engineers."
    ]
  },
  {
    company: "Workmate",
    location: "Jakarta",
    position: "Senior Android Engineer",
    period: "Jan 2018 - Apr 2019",
    achievements: [
      "Rewrote Android codebase from Java to Kotlin in 2 months, improving crash-free rate by 4%.",
      "Reduced GPS fraud in the staffing app by detecting spoofing apps and analyzing geolocation patterns (movement and altitude) to prevent users from clocking in from unauthorized locations."
    ]
  },
  {
    company: "Tiket.com",
    location: "Jakarta",
    position: "Senior Android Engineer",
    period: "Sep 2016 - Dec 2017",
    achievements: [
      "Led the rewrite of a legacy codebase handed over from a software house, improving code quality, developer productivity, and enabling a full UI revamp.",
      "Improved stability (–2% crash rate) via code conventions, clean architecture, testing, and CI/CD adoption.",
      "Mentored engineers through code reviews and weekly tech talks."
    ]
  },
  {
    company: "Kudo",
    location: "Jakarta",
    position: "Android Engineer",
    period: "Aug 2014 - Aug 2016",
    achievements: [
      "Reworked the background download process for APK updates, boosting over-the-air update performance of a kiosk tablet by 70% and reducing maintenance effort.",
      "Led the unified product search API across 5 e-commerce vendors, resulting in maintainable code both mobile and backend API, faster future integration process."
    ]
  }
];

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <div className="max-w-4xl mx-auto px-6 py-12">
        {/* Header */}
        <header className="mb-10">
          <h1 className="text-4xl font-bold mb-2 text-gray-900">Luthfi Hariz</h1>
          <h2 className="text-xl text-gray-600 mb-4">Senior Software Engineer, Fullstack</h2>
          <div className="text-gray-600 space-y-1">
            <p>Bekasi, Indonesia</p>
            <div className="flex flex-wrap gap-4 text-sm">
              <a href="mailto:luthfihariz@gmail.com" className="hover:text-gray-900 transition-colors">luthfihariz@gmail.com</a>
              <a href="https://id.linkedin.com/in/luthfihariz" target="_blank" rel="noopener noreferrer" className="hover:text-gray-900 transition-colors">LinkedIn</a>
            </div>
          </div>
        </header>

        {/* Summary */}
        <section className="mb-12">
          <p className="text-base leading-relaxed text-gray-700">
            Full-stack software engineer with 11 years of experience delivering products from MVP to scale at startups and large tech companies. 
            Strong track record in backend and full-stack development, with leadership and collaboration across teams in Indonesia, Singapore, Australia, and Europe. 
            Open to relocation or remote.
          </p>
        </section>

        {/* Skills */}
        <section className="mb-12">
          <h3 className="text-2xl font-semibold mb-6 text-gray-900">Skills</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-medium text-gray-900 mb-2">Backend</h4>
              <p className="text-gray-700 text-sm">Python, Django, Flask, Typescript, tRPC, Node.js, REST API, PostgreSQL, Supabase</p>
            </div>
            <div>
              <h4 className="font-medium text-gray-900 mb-2">Frontend & Mobile</h4>
              <p className="text-gray-700 text-sm">Typescript, React, Next.js, Java, Kotlin</p>
            </div>
            <div>
              <h4 className="font-medium text-gray-900 mb-2">Cloud/Devops</h4>
              <p className="text-gray-700 text-sm">Docker, AWS, GCP, Terraform, Vercel</p>
            </div>
            <div>
              <h4 className="font-medium text-gray-900 mb-2">AI & Automation</h4>
              <p className="text-gray-700 text-sm">Google Document AI, DialogFlow CX, Vertex AI, OpenAI API</p>
            </div>
            <div>
              <h4 className="font-medium text-gray-900 mb-2">Practices</h4>
              <p className="text-gray-700 text-sm">Agile, CI/CD, Unit Testing, E2E Testing, Stakeholder Management, Milestone Planning</p>
            </div>
            <div>
              <h4 className="font-medium text-gray-900 mb-2">Languages</h4>
              <p className="text-gray-700 text-sm">Bahasa Indonesia (Native), English (Professional)</p>
            </div>
          </div>
        </section>

        {/* Experience */}
        <section className="mb-16">
          <h3 className="text-2xl font-semibold mb-8 text-gray-900">Working Experience</h3>
          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <div key={index} className="border-l-2 border-gray-200 pl-6 relative">
                <div className="absolute w-3 h-3 bg-gray-400 rounded-full -left-2 top-1"></div>
                <div className="mb-3">
                  <h4 className="text-lg font-medium text-gray-900">{exp.company}</h4>
                  <p className="text-gray-600">{exp.position}</p>
                  <p className="text-sm text-gray-500">{exp.period} • {exp.location}</p>
                </div>
                <ul className="space-y-2">
                  {exp.achievements.map((achievement, achIndex) => (
                    <li key={achIndex} className="text-gray-700 text-sm leading-relaxed">
                      • {achievement}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Community & Mentoring */}
        <section className="mb-16">
          <h3 className="text-2xl font-semibold mb-6 text-gray-900">Community & Mentoring</h3>
          <div className="space-y-3">
            <p className="text-gray-700 text-sm leading-relaxed">
              • <strong>Instructor</strong>, Python backend development at Revou, delivering Intro to Python, OOP, Flask, and other best practices. 
              Maintained a high student satisfaction rating of over 4.8/5.
            </p>
            <p className="text-gray-700 text-sm leading-relaxed">
              • <strong>Mentor</strong> at Duniacoding.id, regularly mentor junior engineers, recently on how to leverage AI in daily workflows.
            </p>
          </div>
        </section>

        {/* Education */}
        <section className="mb-16">
          <h3 className="text-2xl font-semibold mb-6 text-gray-900">Education</h3>
          <div>
            <h4 className="font-medium text-gray-900">UIN Syarif Hidayatullah Jakarta</h4>
            <p className="text-gray-600">Computer Science</p>
            <p className="text-sm text-gray-500">Sep 2009 - Apr 2014</p>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-gray-200 pt-8 text-center">
          <p className="text-sm text-gray-500">
            Open to relocation or remote opportunities
          </p>
        </footer>
      </div>

      {/* Structured Data for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            "name": "Luthfi Hariz",
            "jobTitle": "Senior Software Engineer, Fullstack",
            "description": "Full-stack software engineer with 11 years of experience delivering products from MVP to scale at startups and large tech companies",
            "email": "luthfihariz@gmail.com",
            "telephone": "+6285697586581",
            "url": "https://id.linkedin.com/in/luthfihariz",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Bekasi",
              "addressCountry": "Indonesia"
            },
            "alumniOf": {
              "@type": "CollegeOrUniversity",
              "name": "UIN Syarif Hidayatullah Jakarta"
            },
            "knowsAbout": [
              "Python", "Django", "Flask", "TypeScript", "React", "Next.js", 
              "Node.js", "PostgreSQL", "AWS", "GCP", "Docker"
            ],
            "workLocation": ["Remote", "Indonesia", "Australia", "Singapore"]
          })
        }}
      />
    </main>
  );
}