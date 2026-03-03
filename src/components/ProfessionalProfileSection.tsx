import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GraduationCap, Award, Users, MapPin, Star, Globe, BookOpen, Mic } from "lucide-react";

// ─── Palette tokens (deep blue / clean white / soft gray) ─────────────────────
// Primary accent: slate-700 / blue-900
// Active tab: border-blue-700, text-blue-800
// Cards: white bg, gray-100 hover, no heavy borders

// ─── Data ─────────────────────────────────────────────────────────────────────

const degrees = [
    {
        credential: "MBBS",
        institution: "Sardar Patel Medical College",
        location: "Bikaner, India",
    },
    {
        credential: "MD (Physical Medicine & Rehabilitation)",
        institution: "SMS Medical College",
        location: "Jaipur, India",
    },
    {
        credential: "DNB (Physical Medicine & Rehabilitation)",
        institution: "National Board of Examinations",
        location: "New Delhi, India",
    },
    {
        credential: "Senior Residency (PMR)",
        institution: "VMMC & Safdarjung Hospital",
        location: "New Delhi, India",
    },
];

const fellowships = [
    {
        title: "Fellowship in Pain Medicine",
        institution: "Harvard Medical School",
        location: "Boston, USA",
    },
    {
        title: "Fellowship in Interventional Pain",
        institution: "University of Washington",
        location: "Seattle, USA",
    },
    {
        title: "CIPS — Certified Interventional Pain Sonologist",
        institution: "World Institute of Pain",
        location: "USA",
    },
    {
        title: "Palliative Care Fellowship",
        institution: "Tata Memorial Centre",
        location: "Mumbai, India",
    },
    {
        title: "FIPM & FRAPM Fellowship",
        institution: "Aesculap Academy",
        location: "Germany",
    },
    {
        title: "IAPC Certified",
        institution: "Indian Association for Palliative Care",
        location: "India",
    },
];

const featuredAward = {
    title: "1st Indian Woman — CIPS (USA)",
    body:
        "Dr. Navita Purohit Vyas made history by becoming the first Indian woman to receive the Certified Interventional Pain Sonologist (CIPS) credential from the World Institute of Pain (USA) — a globally prestigious certification in advanced pain sonology.",
};

const keyRoles = [
    {
        Icon: BookOpen,
        role: "Program Head",
        org: "Fellowship in Pain Medicine, IAPM",
    },
    {
        Icon: Users,
        role: "Chair, SIG: Neuro Palliative Care",
        org: "World Federation of Neurorehabilitation (WFNR)",
    },
    {
        Icon: Award,
        role: "Associate Editor",
        org: "Journal of ISPRM (JISPRM)",
    },
    {
        Icon: Star,
        role: "Ex-Secretary",
        org: "Indian Association of PMR (IAPMR)",
    },
];

const globalFaculty = [
    { city: "Vienna", event: "WCNR Congress" },
    { city: "Vancouver", event: "ISPRM Congress" },
    { city: "Paris", event: "ISPRM Congress" },
    { city: "Japan", event: "WCNR Congress" },
];

const memberships = [
    { abbr: "IASP", full: "International Association for the Study of Pain" },
    { abbr: "WAPMU", full: "World Association of Pain Medicine Ultrasonography" },
    { abbr: "WFNR", full: "World Federation of Neurorehabilitation" },
    { abbr: "ISPRM", full: "International Society of Physical & Rehabilitation Medicine" },
    { abbr: "GIBS", full: "Global Institute of Biological Sciences" },
    { abbr: "ISSP", full: "Indian Society for Study of Pain" },
    { abbr: "ISS", full: "International Spine Society" },
    { abbr: "IASM", full: "Indian Association of Sports Medicine" },
    { abbr: "IFNR", full: "Indian Federation of Neurorehabilitation (Founder Member)" },
    { abbr: "MAPMR", full: "Maharashtra Association of Physical Medicine & Rehabilitation" },
];

// ─── Tab definitions ──────────────────────────────────────────────────────────
const TABS = [
    { id: "education", label: "Education & Training", Icon: GraduationCap },
    { id: "awards", label: "Awards & Honors", Icon: Award },
    { id: "memberships", label: "Memberships", Icon: Users },
] as const;

type TabId = typeof TABS[number]["id"];

// ─── Sub-components ───────────────────────────────────────────────────────────

const SectionHeading = ({ children }: { children: React.ReactNode }) => (
    <h3 className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-5">
        {children}
    </h3>
);

// ─── Main Component ───────────────────────────────────────────────────────────

export const ProfessionalProfileSection = () => {
    const [active, setActive] = useState<TabId>("education");

    return (
        <section id="profile" className="py-24 bg-white">
            <div className="container max-w-5xl">

                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-14"
                >
                    <span className="inline-block px-4 py-1.5 bg-blue-50 text-blue-700 text-xs font-semibold tracking-wide rounded-full mb-4">
                        Professional Profile
                    </span>
                    <h2 className="font-display text-3xl md:text-4xl font-bold text-slate-900 mb-3">
                        Credentials &amp; Achievements
                    </h2>
                    <p className="text-base text-slate-500 max-w-xl mx-auto">
                        Two decades of advanced training, international recognition, and
                        pioneering contributions to pain and rehabilitation medicine in India.
                    </p>
                </motion.div>

                {/* Custom tab bar */}
                <div className="flex justify-center gap-1 mb-10 border-b border-gray-100">
                    {TABS.map(({ id, label, Icon }) => (
                        <button
                            key={id}
                            onClick={() => setActive(id)}
                            className={`flex items-center gap-2 px-5 py-3 text-sm font-medium border-b-2 transition-all duration-200 focus-visible:outline-none
                ${active === id
                                    ? "border-blue-700 text-blue-800"
                                    : "border-transparent text-slate-500 hover:text-slate-800 hover:border-slate-200"
                                }`}
                        >
                            <Icon className="w-4 h-4" />
                            {label}
                        </button>
                    ))}
                </div>

                {/* Tab panels */}
                <AnimatePresence mode="wait">
                    {/* ── Tab 1: Education ──────────────────────────────────────────── */}
                    {active === "education" && (
                        <motion.div
                            key="education"
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            transition={{ duration: 0.2 }}
                            className="space-y-10"
                        >
                            {/* Education banner */}
                            <div className="rounded-2xl bg-gradient-to-r from-blue-900 to-slate-800 p-8 flex items-start gap-6">
                                <div className="w-14 h-14 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0">
                                    <GraduationCap className="w-7 h-7 text-blue-200" />
                                </div>
                                <div>
                                    <span className="inline-block text-xs font-bold tracking-widest text-blue-300 uppercase mb-2">
                                        Academic Foundation
                                    </span>
                                    <h3 className="font-display text-xl font-bold text-white mb-2">
                                        Harvard, UW &amp; International Training
                                    </h3>
                                    <p className="text-sm text-blue-100/80 leading-relaxed max-w-2xl">
                                        Dr. Navita's training spans four continents — from premier Indian medical colleges
                                        to Harvard Medical School, University of Washington, World Institute of Pain (USA),
                                        Tata Memorial Centre, and Aesculap Academy (Germany), building a truly global
                                        perspective in pain medicine and rehabilitation.
                                    </p>
                                </div>
                            </div>

                            {/* 2-col grid for degrees + fellowships */}
                            <div className="grid md:grid-cols-2 gap-12">
                                {/* Left — Degrees */}
                                <div>
                                    <SectionHeading>Degrees &amp; Qualifications</SectionHeading>
                                    <div className="space-y-0 divide-y divide-gray-100">
                                        {degrees.map((d, i) => (
                                            <motion.div
                                                key={d.credential}
                                                initial={{ opacity: 0, x: -12 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                transition={{ delay: i * 0.07 }}
                                                className="py-4 flex gap-3"
                                            >
                                                <div className="w-2 h-2 rounded-full bg-blue-600 flex-shrink-0 mt-2" />
                                                <div>
                                                    <p className="text-sm font-semibold text-slate-800 leading-snug">
                                                        {d.credential}
                                                    </p>
                                                    <p className="text-sm text-slate-500 mt-0.5">{d.institution}</p>
                                                    <span className="inline-flex items-center gap-1 text-xs text-slate-400 mt-1">
                                                        <MapPin className="w-3 h-3" />
                                                        {d.location}
                                                    </span>
                                                </div>
                                            </motion.div>
                                        ))}
                                    </div>
                                </div>

                                {/* Right — Fellowships */}
                                <div>
                                    <SectionHeading>Fellowships &amp; Specialist Training</SectionHeading>
                                    <div className="space-y-3">
                                        {fellowships.map((f, i) => (
                                            <motion.div
                                                key={f.title}
                                                initial={{ opacity: 0, x: 12 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                transition={{ delay: i * 0.07 }}
                                                className="flex items-start gap-3 p-4 rounded-xl bg-gray-50 hover:bg-blue-50/60 transition-colors"
                                            >
                                                <div className="w-6 h-6 rounded-md bg-blue-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                                                    <GraduationCap className="w-3.5 h-3.5 text-blue-700" />
                                                </div>
                                                <div>
                                                    <p className="text-sm font-semibold text-slate-800 leading-snug">{f.title}</p>
                                                    <p className="text-xs text-slate-500 mt-0.5">{f.institution}</p>
                                                    <span className="inline-flex items-center gap-1 text-xs text-slate-400 mt-0.5">
                                                        <MapPin className="w-3 h-3" />
                                                        {f.location}
                                                    </span>
                                                </div>
                                            </motion.div>
                                        ))}
                                    </div>
                                </div>
                            </div>{/* end 2-col grid */}
                        </motion.div>
                    )}

                    {/* ── Tab 2: Awards ─────────────────────────────────────────────── */}
                    {active === "awards" && (
                        <motion.div
                            key="awards"
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            transition={{ duration: 0.2 }}
                            className="space-y-8"
                        >
                            {/* Featured achievement */}
                            <div className="rounded-2xl bg-gradient-to-r from-blue-900 to-slate-800 p-8 flex items-start gap-6">
                                <div className="w-14 h-14 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0">
                                    <Star className="w-7 h-7 text-yellow-300" />
                                </div>
                                <div>
                                    <span className="inline-block text-xs font-bold tracking-widest text-yellow-300 uppercase mb-2">
                                        Historic Milestone
                                    </span>
                                    <h3 className="font-display text-xl font-bold text-white mb-2">
                                        {featuredAward.title}
                                    </h3>
                                    <p className="text-sm text-blue-100/80 leading-relaxed max-w-2xl">
                                        {featuredAward.body}
                                    </p>
                                </div>
                            </div>

                            {/* Key roles */}
                            <div>
                                <SectionHeading>Key Roles &amp; Leadership</SectionHeading>
                                <div className="grid sm:grid-cols-2 gap-4">
                                    {keyRoles.map(({ Icon, role, org }, i) => (
                                        <motion.div
                                            key={role}
                                            initial={{ opacity: 0, y: 12 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: i * 0.08 }}
                                            className="flex items-start gap-4 p-5 rounded-xl bg-gray-50 hover:bg-blue-50/60 transition-colors border border-gray-100"
                                        >
                                            <div className="w-9 h-9 rounded-lg bg-blue-100 flex items-center justify-center flex-shrink-0">
                                                <Icon className="w-4.5 h-4.5 text-blue-700" />
                                            </div>
                                            <div>
                                                <p className="text-sm font-semibold text-slate-800">{role}</p>
                                                <p className="text-xs text-slate-500 mt-0.5">{org}</p>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>

                            {/* Global faculty */}
                            <div>
                                <SectionHeading>International Faculty</SectionHeading>
                                <p className="text-sm text-slate-500 mb-4">
                                    Invited faculty at WCNR &amp; ISPRM World Congresses across
                                </p>
                                <div className="flex flex-wrap gap-3">
                                    {globalFaculty.map(({ city, event }, i) => (
                                        <motion.div
                                            key={city}
                                            initial={{ opacity: 0, scale: 0.92 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            transition={{ delay: i * 0.07 }}
                                            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gray-50 border border-gray-100"
                                        >
                                            <Globe className="w-3.5 h-3.5 text-blue-600" />
                                            <div>
                                                <p className="text-sm font-semibold text-slate-800">{city}</p>
                                                <p className="text-[11px] text-slate-400">{event}</p>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {/* ── Tab 3: Memberships ────────────────────────────────────────── */}
                    {active === "memberships" && (
                        <motion.div
                            key="memberships"
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            transition={{ duration: 0.2 }}
                        >
                            {/* Memberships banner */}
                            <div className="rounded-2xl bg-gradient-to-r from-blue-900 to-slate-800 p-8 flex items-start gap-6 mb-8">
                                <div className="w-14 h-14 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0">
                                    <Users className="w-7 h-7 text-blue-200" />
                                </div>
                                <div>
                                    <span className="inline-block text-xs font-bold tracking-widest text-blue-300 uppercase mb-2">
                                        Global Memberships
                                    </span>
                                    <h3 className="font-display text-xl font-bold text-white mb-2">
                                        10+ National &amp; International Bodies
                                    </h3>
                                    <p className="text-sm text-blue-100/80 leading-relaxed max-w-2xl">
                                        An active member of leading medical associations across India and the world —
                                        including as a <strong className="text-white">Founder Member of IFNR</strong> (Indian Federation of Neurorehabilitation),
                                        reflecting a lifelong commitment to advancing the field at a national level.
                                    </p>
                                </div>
                            </div>
                            <p className="text-sm text-slate-400 text-center mb-8">
                                Active member of {memberships.length}+ national &amp; international medical bodies
                            </p>
                            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                                {memberships.map(({ abbr, full }, i) => (
                                    <motion.div
                                        key={abbr}
                                        initial={{ opacity: 0, scale: 0.95 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{ delay: i * 0.04 }}
                                        className="flex items-start gap-3 px-4 py-3.5 rounded-xl bg-gray-50 hover:bg-blue-50/50 transition-colors"
                                    >
                                        <span className="text-[11px] font-bold text-blue-700 leading-none mt-0.5 flex-shrink-0 min-w-[44px]">
                                            {abbr}
                                        </span>
                                        <p className="text-[12px] text-slate-500 leading-snug">{full}</p>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

            </div>
        </section>
    );
};
