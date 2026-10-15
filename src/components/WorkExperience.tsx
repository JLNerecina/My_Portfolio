import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Briefcase, 
  Calendar, 
  MapPin, 
  Shield, 
  Headphones, 
  Database, 
  CheckCircle2, 
  ChevronRight, 
  Sparkles,
  ExternalLink,
  Building2,
  FileCheck2,
  Clock,
  Layers,
  Terminal,
  Activity
} from "lucide-react";

export interface ExperienceRole {
  id: string;
  role: string;
  employmentType: "Freelance" | "Internship" | "Part-time" | "Contract";
  period: string;
  duration: string;
  location: string;
  locationType: "Remote" | "Hybrid" | "On-site";
  isCurrent?: boolean;
  category: "IT & Security" | "AI & Audio" | "Research & QA";
  summary?: string;
  subsections?: {
    title: string;
    items: string[];
  }[];
  bullets?: string[];
  skills: string[];
}

export interface CompanyExperience {
  id: string;
  company: string;
  departmentOrDivision?: string;
  totalDuration?: string;
  accentGradient: string;
  borderGlow: string;
  logo: React.ReactNode;
  roles: ExperienceRole[];
}

export const WORK_EXPERIENCES: CompanyExperience[] = [
  {
    id: "argos",
    company: "Argos Multilingual",
    accentGradient: "from-blue-600 via-indigo-600 to-cyan-500",
    borderGlow: "hover:border-cyan-500/40",
    logo: (
      <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#002b49] to-[#006699] border border-cyan-500/30 flex items-center justify-center shadow-lg shadow-cyan-950/40 text-white font-bold text-xl relative overflow-hidden group-hover:scale-105 transition-transform">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(0,198,255,0.3),transparent_70%)]" />
        <span className="relative z-10 font-black tracking-tighter text-cyan-300">a</span>
      </div>
    ),
    roles: [
      {
        id: "argos-ai-specialist",
        role: "AI Audio Transcription - Word Alignment Specialist",
        employmentType: "Freelance",
        period: "Sep 2026 - Present",
        duration: "2 mos",
        location: "San Francisco, California, United States",
        locationType: "Remote",
        isCurrent: true,
        category: "AI & Audio",
        summary: "Supporting the development of AI speech technologies by ensuring precise alignment between spoken audio and transcripts for a large-scale annotation project.",
        bullets: [
          "Adjusted word-level timestamps with millisecond precision using specialized annotation tools",
          "Reviewed and corrected automated transcripts against source audio for accuracy",
          "Split merged words and combined incorrectly separated segments to improve transcript integrity",
          "Identified and tagged vocal events (laughter, sighs, breaths, pauses) per annotation guidelines",
          "Maintained consistent quality and turnaround across project deliverables"
        ],
        skills: [
          "Audio Transcription",
          "Speech AI Alignment",
          "Word Timestamping",
          "Audio Segmentation",
          "Acoustic Event Tagging",
          "Attention to Detail"
        ]
      }
    ]
  },
  {
    id: "sss",
    company: "SSS (Social Security System)",
    departmentOrDivision: "Information Systems Security Division",
    accentGradient: "from-blue-700 via-blue-600 to-indigo-500",
    borderGlow: "hover:border-blue-500/40",
    logo: (
      <div className="w-12 h-12 rounded-2xl bg-[#003882] border border-blue-400/30 flex items-center justify-center shadow-lg shadow-blue-950/50 relative overflow-hidden group-hover:scale-105 transition-transform">
        {/* Stylized SSS striped emblem */}
        <div className="flex flex-col space-y-1 rotate-[-25deg] scale-125">
          <div className="w-8 h-1 bg-white rounded-full opacity-95"></div>
          <div className="w-8 h-1 bg-white rounded-full opacity-80"></div>
          <div className="w-8 h-1 bg-white rounded-full opacity-65"></div>
        </div>
      </div>
    ),
    roles: [
      {
        id: "sss-security-intern",
        role: "Information Systems Security Intern",
        employmentType: "Internship",
        period: "Sep 2026 - Present",
        duration: "2 mos",
        location: "Quezon City, National Capital Region, Philippines",
        locationType: "Hybrid",
        isCurrent: true,
        category: "IT & Security",
        summary: "Information Systems Security Intern supporting daily database operations, IT service management, and records management.",
        bullets: [
          "Performed daily database synchronization by connecting to remote servers via SSH (PuTTY) and extracting SQL scripts for scheduled updates",
          "Cleaned and validated SQL scripts, then executed them statement by statement through the command line (CMD and bash) to update the Oracle Employee Directory and create the data view",
          "Documented step-by-step procedures to standardize recurring tasks and support knowledge transfer",
          "Managed IT Service Management (ITSM) service request tickets: categorized, assigned to the proper department and personnel, responded to requesters through email templates, and closed resolved tickets",
          "Organized and maintained the department's digital and physical records, including folder structuring, sorting, and merging, and handled document routing with logbook tracking"
        ],
        skills: [
          "Database Queries",
          "Identity and Access Management (IAM)",
          "SSH / PuTTY",
          "Oracle Database",
          "Bash & CMD Scripting",
          "ITSM Ticketing",
          "System Security Protocols"
        ]
      }
    ]
  },
  {
    id: "consumer-republiq",
    company: "COnsumer REpubliQ",
    totalDuration: "2 yrs 10 mos",
    accentGradient: "from-amber-600 via-orange-600 to-yellow-500",
    borderGlow: "hover:border-amber-500/40",
    logo: (
      <div className="w-12 h-12 rounded-2xl bg-zinc-900 border border-zinc-700/60 flex items-center justify-center shadow-lg relative overflow-hidden group-hover:scale-105 transition-transform">
        <div className="w-9 h-9 rounded-full bg-white flex items-center justify-center p-1">
          <span className="text-[10px] font-black tracking-tighter text-zinc-950 uppercase leading-none text-center">
            CR
          </span>
        </div>
      </div>
    ),
    roles: [
      {
        id: "cr-quality-checker",
        role: "Quality Checker",
        employmentType: "Part-time",
        period: "Dec 2025 - Aug 2026",
        duration: "9 mos",
        location: "No. 33 Shaw Boulevard, Pasig, Philippines",
        locationType: "Remote",
        category: "Research & QA",
        subsections: [
          {
            title: "Data Management & Security",
            items: [
              "Securely handle sensitive Personal Identifiable Information (PII) of respondents in compliance with data privacy laws.",
              "Maintain and update internal databases with the status of verified versus rejected entries."
            ]
          },
          {
            title: "Respondent Verification (Back-Checking)",
            items: [
              "Conduct \"callback\" audits by contacting survey respondents to verify their participation.",
              "Confirm the accuracy of key demographic data and specific responses provided during the initial interview.",
              "Validate that ethical protocols and \"Informed Consent\" procedures were followed by the field team."
            ]
          },
          {
            title: "Reporting & Documentation",
            items: [
              "Record and categorize all findings, errors, and discrepancies in a centralized tracking system.",
              "Provide feedback reports to Field Managers to help improve interviewer performance and data collection methods."
            ]
          }
        ],
        skills: [
          "Data Privacy & PII Literacy",
          "Ethical Judgment & Compliance",
          "Quality Assurance",
          "Audit & Back-Checking",
          "Discrepancy Reporting"
        ]
      },
      {
        id: "cr-interviewer",
        role: "Telephone Interviewer",
        employmentType: "Contract",
        period: "Feb 2025 - Apr 2026",
        duration: "1 yr 3 mos",
        location: "No. 33 Shaw Boulevard, Pasig, Philippines",
        locationType: "Hybrid",
        category: "Research & QA",
        bullets: [
          "Conducted phone interviews focused on gathering consumer insights for market research projects, with common topics including upcoming product launches, product assessments, and market trends.",
          "Engaged professionally with diverse respondents to elicit high-quality, unbiased data while building rapport and encouraging detailed responses.",
          "Strictly adhered to company protocols, ethical guidelines, and data confidentiality standards to protect sensitive information and ensure compliance.",
          "Managed time effectively to meet tight research deadlines, delivering accurate and reliable results that supported informed business recommendations."
        ],
        skills: [
          "Market Research",
          "Consumer Insights",
          "Professional Communication",
          "Data Confidentiality Standards",
          "Interviewing Methodologies"
        ]
      },
      {
        id: "cr-transcriber",
        role: "Audio Transcriber",
        employmentType: "Part-time",
        period: "Nov 2023 - Jan 2025",
        duration: "1 yr 3 mos",
        location: "No. 33 Shaw Boulevard, Pasig, Philippines",
        locationType: "Remote",
        category: "AI & Audio",
        bullets: [
          "Transcribed audio files for research projects, focusing on group discussions.",
          "Delivered accurate and high-quality transcriptions under tight deadlines."
        ],
        skills: [
          "Audio Transcription",
          "Research Documentation",
          "Focus Group Listening",
          "Time Management"
        ]
      }
    ]
  },
  {
    id: "pharmacy",
    company: "Healthcare Pharmacy",
    accentGradient: "from-emerald-600 via-teal-600 to-green-500",
    borderGlow: "hover:border-emerald-500/40",
    logo: (
      <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-950 to-teal-900 border border-emerald-500/30 flex items-center justify-center shadow-lg shadow-emerald-950/40 text-emerald-300 font-bold relative overflow-hidden group-hover:scale-105 transition-transform">
        <div className="grid grid-cols-2 gap-1 p-2">
          <div className="w-2.5 h-2.5 bg-emerald-400 rounded-[2px]" />
          <div className="w-2.5 h-2.5 bg-teal-300 rounded-[2px]" />
          <div className="w-2.5 h-2.5 bg-teal-500 rounded-[2px]" />
          <div className="w-2.5 h-2.5 bg-emerald-200 rounded-[2px]" />
        </div>
      </div>
    ),
    roles: [
      {
        id: "pharmacy-intern",
        role: "Inventory Management Intern (Work Immersion)",
        employmentType: "Internship",
        period: "Mar 2023 - Apr 2023",
        duration: "2 mos",
        location: "National Road, Limay, Bataan, Philippines",
        locationType: "On-site",
        category: "Research & QA",
        summary: "Managed daily inventory operations and digital record-keeping during a Senior High School work immersion program.",
        subsections: [
          {
            title: "Data Digitization",
            items: [
              "Transferred manual stock records into Microsoft Excel, creating an organized database for better tracking."
            ]
          },
          {
            title: "Quality Assurance",
            items: [
              "Audited health products for expiration dates, ensuring 100% compliance with safety standards."
            ]
          },
          {
            title: "Process Optimization",
            items: [
              "Monitored stock levels and streamlined the morning refill process to maintain store efficiency."
            ]
          }
        ],
        skills: [
          "Microsoft Excel",
          "Data Entry",
          "Inventory Management",
          "Quality Assurance Audit",
          "Store Logistics"
        ]
      }
    ]
  }
];

export const WorkExperienceSection: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState<string>("All");

  const filterOptions = [
    { label: "All Roles", value: "All", count: 6 },
    { label: "Active Roles", value: "Current", count: 2 },
    { label: "IT & Security", value: "IT & Security", count: 1 },
    { label: "AI & Audio", value: "AI & Audio", count: 2 },
    { label: "Research & QA", value: "Research & QA", count: 3 }
  ];

  // Helper to test if a company has roles matching the filter
  const matchesFilter = (role: ExperienceRole) => {
    if (selectedFilter === "All") return true;
    if (selectedFilter === "Current") return !!role.isCurrent;
    return role.category === selectedFilter;
  };

  const filteredCompanies = WORK_EXPERIENCES.map((company) => ({
    ...company,
    roles: company.roles.filter(matchesFilter)
  })).filter((company) => company.roles.length > 0);

  return (
    <section id="experience" className="py-24 relative overflow-hidden bg-black/20">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-blue-600/10 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[400px] h-[300px] bg-cyan-600/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 relative">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-mono uppercase tracking-widest mb-4"
          >
            <Briefcase className="w-3.5 h-3.5" />
            Professional Background
          </motion.div>

          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-4"
          >
            Work Experience
          </motion.h2>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-zinc-400 text-base md:text-lg max-w-2xl mx-auto font-light leading-relaxed"
          >
            Hands-on industry experience across information systems security, AI audio annotation, market research verification, and database operations.
          </motion.p>

          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: 80 }}
            viewport={{ once: true }}
            className="h-1 bg-gradient-to-r from-blue-500 to-cyan-400 mx-auto mt-6 rounded-full"
          />
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap justify-center gap-2 mb-14">
          {filterOptions.map((opt) => (
            <button
              key={opt.value}
              onClick={() => setSelectedFilter(opt.value)}
              className={`px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider transition-all duration-200 flex items-center gap-2 cursor-pointer ${
                selectedFilter === opt.value
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-600/30 border border-blue-400/40 font-semibold scale-105"
                  : "bg-zinc-900/80 text-zinc-400 hover:text-white border border-zinc-800 hover:border-zinc-700"
              }`}
            >
              <span>{opt.label}</span>
              <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                selectedFilter === opt.value ? "bg-white/20 text-white" : "bg-zinc-800 text-zinc-500"
              }`}>
                {opt.count}
              </span>
            </button>
          ))}
        </div>

        {/* Companies & Roles Grid / Stack */}
        <div className="space-y-10">
          <AnimatePresence mode="popLayout">
            {filteredCompanies.map((company, companyIdx) => (
              <motion.div
                key={company.id}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.4, delay: companyIdx * 0.08 }}
                className={`bg-zinc-950/60 backdrop-blur-xl border border-zinc-800/80 rounded-3xl p-6 sm:p-8 md:p-10 transition-all duration-300 relative group overflow-hidden shadow-2xl ${company.borderGlow}`}
              >
                {/* Subtle top subtle border gradient */}
                <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${company.accentGradient} opacity-40 group-hover:opacity-100 transition-opacity`} />

                {/* Company Header Card */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 mb-8 border-b border-zinc-800/60">
                  <div className="flex items-center gap-4">
                    {company.logo}
                    <div>
                      <div className="flex items-center gap-3 flex-wrap">
                        <h3 className="text-xl md:text-2xl font-bold text-white group-hover:text-blue-100 transition-colors">
                          {company.company}
                        </h3>
                        {company.totalDuration && (
                          <span className="text-xs px-2.5 py-0.5 rounded-full bg-zinc-800 text-zinc-300 font-mono border border-zinc-700/50">
                            {company.totalDuration} tenure
                          </span>
                        )}
                        {company.roles.some(r => r.isCurrent) && (
                          <span className="inline-flex items-center gap-1.5 text-[11px] px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 font-mono border border-emerald-500/20">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                            Current Organization
                          </span>
                        )}
                      </div>
                      {company.departmentOrDivision && (
                        <p className="text-xs md:text-sm text-zinc-400 font-light mt-0.5">
                          {company.departmentOrDivision}
                        </p>
                      )}
                    </div>
                  </div>

                  {company.roles.length > 1 && (
                    <div className="text-xs text-zinc-400 font-mono flex items-center gap-1.5 self-start md:self-auto bg-zinc-900/90 px-3 py-1.5 rounded-xl border border-zinc-800">
                      <Layers className="w-3.5 h-3.5 text-amber-400" />
                      <span>{company.roles.length} Distinct Roles</span>
                    </div>
                  )}
                </div>

                {/* Roles Timeline inside the Company */}
                <div className="relative">
                  {/* Vertical connecting line if multiple roles */}
                  {company.roles.length > 1 && (
                    <div className="absolute left-3.5 top-6 bottom-6 w-0.5 bg-gradient-to-b from-blue-500/50 via-zinc-800 to-zinc-800/20 hidden sm:block" />
                  )}

                  <div className="space-y-8">
                    {company.roles.map((role) => (
                      <div 
                        key={role.id}
                        className={`relative ${company.roles.length > 1 ? "sm:pl-10" : ""}`}
                      >
                        {/* Timeline Node dot for multiple roles */}
                        {company.roles.length > 1 && (
                          <div className="absolute left-1.5 top-1.5 -translate-x-1/2 w-4 h-4 rounded-full bg-zinc-900 border-2 border-blue-500 hidden sm:flex items-center justify-center">
                            <div className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                          </div>
                        )}

                        <div className="bg-zinc-900/40 rounded-2xl p-5 md:p-6 border border-zinc-800/50 hover:border-zinc-700/60 transition-colors">
                          {/* Role Header Info */}
                          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-3 mb-4">
                            <div>
                              <div className="flex items-center gap-2 flex-wrap mb-1">
                                <h4 className="text-lg md:text-xl font-bold text-white tracking-tight">
                                  {role.role}
                                </h4>
                                <span className="text-[11px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-md bg-blue-500/10 text-blue-400 border border-blue-500/20">
                                  {role.employmentType}
                                </span>
                                {role.isCurrent && (
                                  <span className="text-[11px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center gap-1">
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                                    Present
                                  </span>
                                )}
                              </div>

                              <div className="flex flex-wrap items-center gap-y-1 gap-x-4 text-xs text-zinc-400 font-mono">
                                <div className="flex items-center gap-1.5">
                                  <Calendar className="w-3.5 h-3.5 text-zinc-500" />
                                  <span>{role.period}</span>
                                  <span className="text-zinc-600">•</span>
                                  <span className="text-zinc-300 font-semibold">{role.duration}</span>
                                </div>
                                <div className="flex items-center gap-1.5">
                                  <MapPin className="w-3.5 h-3.5 text-zinc-500" />
                                  <span>{role.location}</span>
                                  <span className="text-zinc-500">({role.locationType})</span>
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* Role Summary if available */}
                          {role.summary && (
                            <p className="text-sm text-zinc-300 leading-relaxed font-light mb-4 bg-zinc-950/40 p-3.5 rounded-xl border border-zinc-800/40">
                              {role.summary}
                            </p>
                          )}

                          {/* Subsections with categorized responsibilities */}
                          {role.subsections && role.subsections.length > 0 && (
                            <div className="space-y-4 mb-5">
                              {role.subsections.map((sub, sIdx) => (
                                <div key={sIdx} className="bg-black/20 p-4 rounded-xl border border-zinc-800/40">
                                  <h5 className="text-xs font-semibold text-blue-400 uppercase tracking-wider font-mono mb-2 flex items-center gap-1.5">
                                    <FileCheck2 className="w-3.5 h-3.5 text-blue-400" />
                                    {sub.title}
                                  </h5>
                                  <ul className="space-y-1.5 pl-1">
                                    {sub.items.map((item, iIdx) => (
                                      <li key={iIdx} className="text-xs md:text-sm text-zinc-300 font-light flex items-start gap-2.5 leading-relaxed">
                                        <span className="w-1.5 h-1.5 rounded-full bg-blue-500/80 mt-2 shrink-0" />
                                        <span>{item}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              ))}
                            </div>
                          )}

                          {/* Flat Bullet List if no subsections */}
                          {role.bullets && role.bullets.length > 0 && (
                            <ul className="space-y-2 mb-5">
                              {role.bullets.map((bullet, bIdx) => (
                                <li key={bIdx} className="text-xs md:text-sm text-zinc-300 font-light flex items-start gap-2.5 leading-relaxed">
                                  <span className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-2 shrink-0 shadow-[0_0_8px_rgba(59,130,246,0.6)]" />
                                  <span>{bullet}</span>
                                </li>
                              ))}
                            </ul>
                          )}

                          {/* Core Skills Chips */}
                          <div className="pt-3 border-t border-zinc-800/50">
                            <div className="flex items-center gap-2 mb-2.5">
                              <Sparkles className="w-3.5 h-3.5 text-zinc-400" />
                              <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-400">
                                Core Competencies & Skills
                              </span>
                            </div>
                            <div className="flex flex-wrap gap-1.5">
                              {role.skills.map((skill, skIdx) => (
                                <span
                                  key={skIdx}
                                  className="px-2.5 py-1 rounded-lg bg-zinc-800/70 hover:bg-zinc-800 border border-zinc-700/60 text-zinc-300 text-[11px] font-mono transition-colors"
                                >
                                  {skill}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
