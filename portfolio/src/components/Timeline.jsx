import { useState } from "react";

export default function Timeline() {
  const events = [
    { year: "1st Year", title: "Joined Coding Club", desc: "Built first React app; volunteered at tech fest.", img: "/images/yr1.png" },
    { year: "2nd Year", title: "Hackathon Sprint", desc: "Won campus hackathon; learned Tailwind.", img: "/images/yr2.png" },
    { year: "3rd Year", title: "Internship", desc: "Worked on dashboards & design system.", img: "/images/yr3.png" },
    { year: "4th Year", title: "Capstone & Portfolio", desc: "Led UI revamp & shipped polished portfolio.", img: "/images/yr4.png" },
  ];
  const [active, setActive] = useState(null);

  return (
    <section id="timeline" className="section">
      <h2 className="text-3xl font-extrabold mb-10">Journey (1st → 4th Year)</h2>
      <div className="relative pl-10">
        <div className="absolute left-4 top-0 bottom-0 w-[3px] bg-zinc-300"></div>
        <ul className="space-y-10">
          {events.map((e, i) => (
            <li key={i} className="relative">
              <span className="absolute left-2 top-2 w-4 h-4 rounded-full bg-amber-500 ring-4 ring-amber-500/20"></span>
              <div
                className="ml-6 card p-5"
                onMouseEnter={() => setActive(i)}
                onMouseLeave={() => setActive(null)}
                onFocus={() => setActive(i)}
                onBlur={() => setActive(null)}
                tabIndex={0}
              >
                <div className="flex items-center justify-between gap-4">
                  <h3 className="text-xl font-bold">{e.year} — {e.title}</h3>
                  <span className="text-sm text-zinc-500">Hover to see photo</span>
                </div>
                <p className="mt-1 text-zinc-700">{e.desc}</p>
                <div className={`mt-4 overflow-hidden transition-[max-height,opacity] duration-300 ${active===i ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}>
                  <img src={e.img} alt={e.title} className="rounded-xl mt-2" />
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
