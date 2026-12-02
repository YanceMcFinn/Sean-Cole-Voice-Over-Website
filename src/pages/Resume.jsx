import { Mic, Download, Gamepad2, Tv, GraduationCap, Award } from 'lucide-react';

// DATA STRUCTURES

const ROLE_COLOR_BANK = [
  { text: "text-pink-500", border: "border-pink-500", bg: "bg-pink-500" },
  { text: "text-cyan-500", border: "border-cyan-500", bg: "bg-cyan-500" },
  { text: "text-amber-500", border: "border-amber-500", bg: "bg-amber-500" },
  { text: "text-fuchsia-500", border: "border-fuchsia-500", bg: "bg-fuchsia-500" },
  { text: "text-emerald-500", border: "border-emerald-500", bg: "bg-emerald-500" },
  { text: "text-orange-500", border: "border-orange-500", bg: "bg-orange-500" },
]

const GAME_CREDITS = [
  {
    title: "Baxverse All Stars",
    role: "Nieve the White Dog",
    production: "BaxterStellar",
    year: "2025"
  }
];

const ANIMATION_CREDITS = [
  {
    title: "Tales From Space",
    role: "Repairman",
    roleNote:"",
    production: "Tellinallfilms",
    year: "2025"
  },
  {
    title: "Ironroth",
    role: "Commander James Felstone",
    roleNote:"",
    production: "SirThompshire",
    year: "2026"
  },
  {
    title: "Parasite Eve II In a Nutshell",
    role: "Kyle Madigan",
    roleNote:"",
    production: "RABtoons",
    year: "2026"
  }
];

const PODCAST_CREDITS = [
  {
    title: "Curse of The Mummy",
    role: "Uncle Ben",
    roleNote: "",
    production: "Goosebumps Audiobooks!",
    year: "2025"
  },
  {
    title: "The Hulk: Apex Prey",
    role: "Samuel Sterns/The Leader",
    roleNote: "",
    production: "Audio Anomaly",
    year: "2025"
  },
   {
    title: "Neon City",
    role: "Spike Sanders",
    roleNote: "",
    production: "SimpleToons",
    year: "2025"
  },
   {
    title: "Leftovers At The End Of The World",
    role: "Baxter",
    roleNote: "",
    production: "Kennedi Rianne",
    year: "2025"
  },
   {
    title: "LIMITS",
    role: "Elemax",
    roleNote: "",
    production: "Nicholas Gatlin",
    year: "2025"
  },
   {
    title: "Tales From The Janitor",
    role: "Old Man",
    roleNote: "",
    production: "Bone13",
    year: "2025"
  }

];

const TRAINING_DATA = [
  {
    course: "Audio Engineering for Voice Actors",
    school: "Closing Credits",
    instructor: "Instructors: Tony Wijs & Laneth Sffarlenn"
  },
  {
    course: "Demo Engineering",
    school: "Closing Credits",
    instructor: "Instructors: Tony Wijs & Laneth Sffarlenn"
  },
   {
    course: "Improvisation",
    school: "Closing Credits",
    instructor: "Instructor: June Yoon"
  },
  {
    course: "Voice Acting 101",
    school: "Closing Credits",
    instructor: "Instructor: Jamil Burger"
  },
  {
    course: "Voice Acting 201",
    school: "Closing Credits",
    instructor: "Instructor: Joe Goffeney"
  },
  {
    course: "Motivate Your Career",
    school: "Closing Credits",
    instructor: "Instructor: Deb Munro"
  },
  {
    course: "Character Voices and Thinking Outside The Box",
    school: "Closing Credits",
    instructor: "Instructor: Timothy Banfield"
  },
  {
    course: "Game Mode: Acting for Video Games",
    school: "Closing Credits",
    instructor: "Instructor: Chris Okawa"
  },
];

const SKILLS_DATA = [
  /*{ label: "Vocal Range", color: "text-yellow-400", detail: "Tenor / Baritone (Youthful to Gravelly Villain)" },*/
  { label: "Performance", color: "text-pink-400", detail: "Creature Sounds, Death Screams, Battle Cries" },
  { label: "Dialects", color: "text-cyan-400", detail: "Standard American, British, Russian, Transatlantic, Southern US, New York" }
];

export default function Resume() {
  return (
    <div>
      {/* HEADER SECTION */}
      <section className="w-full bg-indigo-900 text-white py-16 border-b-4 border-indigo-950">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tight">RESUME & CREDITS</h1>
            <p className="text-lg font-bold text-indigo-200 mt-2">
              Selected video game, animation, anime dubbing, and commercial credits.
            </p>
          </div>
          <a 
            href="/resume.pdf" 
            download 
            className="bg-yellow-400 hover:bg-yellow-300 text-indigo-950 font-black px-6 py-3.5 rounded-xl border-2 border-indigo-950 shadow-[4px_4px_0px_0px_rgba(236,72,153,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all flex items-center gap-2.5 shrink-0"
          >
            <Download className="w-5 h-5 stroke-[3]" /> DOWNLOAD FULL RESUME (PDF)
          </a>
        </div>
      </section>

      {/* LIST RESUME CONTENT */}
      <section className="w-full bg-indigo-950 py-16 border-b-4 border-indigo-900">
        <div className="max-w-5xl mx-auto px-6 space-y-16">

          {/* CATEGORY 1: AUDIO DRAMAS/PODCASTS */}
          <div>
            <div className="flex items-center gap-3 border-b-4 border-emerald-400 pb-3 mb-6">
              <Mic className="w-8 h-8 text-emerald-400" />
              <h2 className="text-2xl md:text-3xl font-black text-white uppercase tracking-tight">
                AUDIO DRAMAS/PODCASTS
              </h2>
            </div>

            <ul className="divide-y-2 divide-indigo-900/80 text-indigo-100 font-sans">
              {PODCAST_CREDITS.map((item, idx) => {
                const colors = ROLE_COLOR_BANK[idx % ROLE_COLOR_BANK.length];
                return (
                <li key={idx} className="py-4 flex flex-col md:flex-row md:items-center justify-between gap-2 hover:bg-indigo-900/30 px-3 rounded-lg transition-colors">
                  <div>
                    <span className="font-heading font-black text-lg text-white">{item.title.toUpperCase()}</span>
                    <span className="mx-2 text-indigo-500 hidden md:inline">•</span>
                    <span className={`font-bold ${colors.text} block md:inline`}>
                      Role: {item.role} <span className="text-indigo-300 font-normal">{item.roleNote}</span>
                    </span>
                  </div>
                  <div className="text-xs font-bold text-indigo-400 uppercase tracking-wider shrink-0">
                    {item.production}
                  </div>
                </li>
              )})}
            </ul>
          </div>
          
          {/* CATEGORY 2: ANIMATION & DUBBING */}
          <div>
            <div className="flex items-center gap-3 border-b-4 border-pink-500 pb-3 mb-6">
              <Tv className="w-8 h-8 text-pink-500" />
              <h2 className="text-2xl md:text-3xl font-black text-white uppercase tracking-tight">
                ANIMATION & DUBBING
              </h2>
            </div>

            <ul className="divide-y-2 divide-indigo-900/80 text-indigo-100 font-sans">
              {ANIMATION_CREDITS.map((item, idx) => {
                 const colors = ROLE_COLOR_BANK[idx % ROLE_COLOR_BANK.length]
                return (
                <li key={idx} className="py-4 flex flex-col md:flex-row md:items-center justify-between gap-2 hover:bg-indigo-900/30 px-3 rounded-lg transition-colors">
                  <div>
                    <span className="font-heading font-black text-lg text-white">{item.title.toUpperCase()}</span>
                    <span className="mx-2 text-indigo-500 hidden md:inline">•</span>
                    <span className={`font-bold ${colors.text} block md:inline`}>
                      Role: {item.role} <span className="text-indigo-300 font-normal">{item.roleNote}</span>
                    </span>
                  </div>
                  <div className="text-xs font-bold text-indigo-400 uppercase tracking-wider shrink-0">
                    {item.production}
                  </div>
                </li>
              )})}
            </ul>
          </div>

          {/* CATEGORY 3: VIDEO GAMES */}
          <div>
            <div className="flex items-center gap-3 border-b-4 border-yellow-400 pb-3 mb-6">
              <Gamepad2 className="w-8 h-8 text-yellow-400" />
              <h2 className="text-2xl md:text-3xl font-black text-white uppercase tracking-tight">
                VIDEO GAMES
              </h2>
            </div>

            <ul className="divide-y-2 divide-indigo-900/80 text-indigo-100 font-sans">
              {GAME_CREDITS.map((item, idx) => {
                const colors = ROLE_COLOR_BANK[idx % ROLE_COLOR_BANK.length]

                return (
                <li key={idx} className="py-4 flex flex-col md:flex-row md:items-center justify-between gap-2 hover:bg-indigo-900/30 px-3 rounded-lg transition-colors">
                  <div>
                    <span className="font-heading font-black text-lg text-white">{item.title}</span>
                    <span className="mx-2 text-indigo-500 hidden md:inline">•</span>
                    <span className={`font-bold ${colors.text} block md:inline`}>
                      Role: {item.role} <span className="text-indigo-300 font-normal">{item.roleNote}</span>
                    </span>
                  </div>
                  <div className="text-xs font-bold text-indigo-400 uppercase tracking-wider shrink-0">
                    {item.production}
                  </div>
                </li>
              )})}
            </ul>
          </div>

          {/* CATEGORY 4: TRAINING & EDUCATION */}
          <div>
            <div className="flex items-center gap-3 border-b-4 border-cyan-400 pb-3 mb-6">
              <GraduationCap className="w-8 h-8 text-cyan-400" />
              <h2 className="text-2xl md:text-3xl font-black text-white uppercase tracking-tight">
                TRAINING & COACHING
              </h2>
            </div>

            <ul className="divide-y-2 divide-indigo-900/80 text-indigo-100 font-sans">
              {TRAINING_DATA.map((item, idx) => {
                const colors = ROLE_COLOR_BANK[idx % ROLE_COLOR_BANK.length]

                return (
                <li key={idx} className="py-3.5 flex flex-col md:flex-row md:items-center justify-between gap-1 hover:bg-indigo-900/30 px-3 rounded-lg transition-colors">
                  <span className="font-bold text-white text-base">
                    <span className={`${colors.text} font-black`}>{item.course}</span> — {item.school}
                  </span>
                  <span className="text-xs font-bold text-indigo-400 uppercase">{item.instructor}</span>
                </li>
              )})}
            </ul>
          </div>

          {/* CATEGORY 5: SPECIAL SKILLS & ACCENTS*/}
          <div>
            <div className="flex items-center gap-3 border-b-4 border-indigo-700 pb-3 mb-6">
              <Award className="w-8 h-8 text-indigo-300" />
              <h2 className="text-2xl md:text-3xl font-black text-white uppercase tracking-tight">
                SPECIAL SKILLS
              </h2>
            </div>

            <div className="bg-indigo-900/40 p-6 rounded-xl border-2 border-indigo-800/80 text-sm font-bold leading-relaxed space-y-2">
              {SKILLS_DATA.map((item, idx) => (
                <p key={idx}>
                  <strong className={`${item.color} font-heading`}>{item.label}:</strong> {item.detail}
                </p>
              ))}
            </div>
          </div>

        </div>
        
      </section>
    </div>
  );
}