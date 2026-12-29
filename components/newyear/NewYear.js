// สำเนาอ่านประกอบของบล็อก NEWYEAR ใน index.html (ใช้ React.createElement เหมือนตัวจริง)
const { createElement: e } = React;

// ===== NEWYEAR START =====
// ธีมปีใหม่ (ชั่วคราว) — ลบบล็อกนี้ + จุดที่มีคอมเมนต์ "NEWYEAR" + CSS บล็อก NEWYEAR
// เปิดเอง 1 ม.ค. 2027 และปิดเองหลัง NY_END (เวลาไทย) · ดูก่อนได้ด้วย ?preview=newyear
const NY_START = new Date("2027-01-01T00:00:00+07:00");
const NY_END = new Date("2027-01-08T00:00:00+07:00");
const NY_PREVIEW = new URLSearchParams(window.location.search).get("preview") === "newyear";
const SITE_NOW = NY_PREVIEW ? NY_START : new Date();
const SHOW_NY = SITE_NOW >= NY_START && SITE_NOW < NY_END;

const NY_COLORS = ["#ffd54a", "#e8246e", "#c6dc3b", "#59d3ff"];
const NY_SVG = {
  hat: `<svg viewBox="0 0 60 64" style="display:block;width:100%;height:auto"><path d="M30 8L52 56H8Z" fill="#e8246e" stroke="#1b1040" stroke-width="3" stroke-linejoin="round"/><path d="M23 23L40 30M16 38L46 49" stroke="#ffd54a" stroke-width="6" stroke-linecap="round"/><rect x="5" y="52" width="50" height="9" rx="4.5" fill="#c6dc3b" stroke="#1b1040" stroke-width="3"/><circle cx="30" cy="8" r="6.5" fill="#ffd54a" stroke="#1b1040" stroke-width="3"/></svg>`,
  popper: `<svg viewBox="0 0 60 60" style="display:block;width:100%;height:auto"><path d="M5 55L19 22L38 41Z" fill="#ffd54a" stroke="#1b1040" stroke-width="3" stroke-linejoin="round"/><path d="M13 37L25 49" stroke="#e8246e" stroke-width="5"/><path d="M30 24C31 16 38 17 37 9M37 31C44 29 45 36 54 33" fill="none" stroke="#c6dc3b" stroke-width="4" stroke-linecap="round"/><circle cx="46" cy="15" r="4" fill="#e8246e"/><circle cx="52" cy="47" r="3.5" fill="#59d3ff"/><circle cx="24" cy="8" r="3.5" fill="#59d3ff"/></svg>`,
  balloon: `<svg viewBox="0 0 48 64" style="display:block;width:100%;height:auto"><ellipse cx="24" cy="23" rx="19" ry="21" fill="#59d3ff" stroke="#1b1040" stroke-width="3"/><path d="M24 44L20 50H28Z" fill="#59d3ff" stroke="#1b1040" stroke-width="3" stroke-linejoin="round"/><path d="M24 50C16 55 32 58 24 63" fill="none" stroke="#f5f0ff" stroke-width="2"/><path d="M13 18C14 12 18 9 22 8" fill="none" stroke="#f5f0ff" stroke-width="4" stroke-linecap="round"/></svg>`,
  burst: `<svg viewBox="0 0 60 60" style="display:block;width:100%;height:auto"><g stroke="currentColor" stroke-width="3.5" stroke-linecap="round"><path d="M30 4V18M30 42V56M4 30H18M42 30H56M11.5 11.5L21 21M39 39L48.5 48.5M48.5 11.5L39 21M21 39L11.5 48.5"/></g><circle cx="30" cy="30" r="4" fill="currentColor"/></svg>`,
};
const NY_EMBLEM = { sativa: "popper", indica: "balloon", hybrid: "burst", compound: "popper" };

const NyArt = ({ name, className, style }) =>
  e("span", { "aria-hidden": "true", className, style, dangerouslySetInnerHTML: { __html: NY_SVG[name] } });

// พู่กระดาษฟอยล์บนหัวการ์ด
const NY_FRINGE_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 10" preserveAspectRatio="none"><path d="M0 0H12L6 10Z" fill="#ffd54a"/><path d="M12 0H24L18 10Z" fill="#e8246e"/><path d="M24 0H36L30 10Z" fill="#c6dc3b"/><path d="M36 0H48L42 10Z" fill="#59d3ff"/></svg>`;
const NyFringe = () =>
  e("span", {
    "aria-hidden": "true",
    className: "absolute top-0 left-0 right-0 h-[9px] pointer-events-none",
    style: {
      backgroundImage: `url("data:image/svg+xml,${encodeURIComponent(NY_FRINGE_SVG)}")`,
      backgroundRepeat: "repeat-x",
      backgroundSize: "44px 9px",
    },
  });

// พลุด้านหลังหัวเว็บ: [ซ้าย%, บน px, ขนาด px]
const NY_BURSTS = [[6, 30, 74], [20, 122, 46], [30, 18, 38], [66, 24, 44], [78, 110, 56], [89, 36, 78]];
const NewYearSky = () =>
  e(
    "div",
    {
      "aria-hidden": "true",
      className: "absolute inset-x-0 top-0 h-[230px] overflow-hidden pointer-events-none",
      style: { background: "radial-gradient(ellipse at 50% 0%, rgba(255,213,74,.22), transparent 62%)" },
    },
    NY_BURSTS.map(([left, top, size], i) =>
      e(NyArt, {
        key: i,
        name: "burst",
        className: "ny-burst",
        style: { left: `${left}%`, top, width: size, color: NY_COLORS[i % 4], animationDelay: `${i * -0.55}s` },
      }),
    ),
  );

// กระดาษโปรยชั้นหน้าสุด (ไม่บังการกด)
const NewYearConfetti = () =>
  e(
    "div",
    { "aria-hidden": "true", className: "fixed inset-0 overflow-hidden pointer-events-none z-30" },
    Array.from({ length: 36 }, (_, i) => {
      const dur = 8 + (i % 7) * 1.3;
      return e("span", {
        key: i,
        className: "ny-confetti",
        style: {
          left: `${(i * 56.98 + 3) % 100}%`,
          width: 5 + (i % 3),
          height: 9 + (i % 4),
          background: NY_COLORS[i % 4],
          opacity: 0.85,
          animationDuration: `${dur}s`,
          animationDelay: `${-((i * 0.7549) % 1) * dur}s`,
        },
      });
    }),
  );

const NewYearStrip = () =>
  e(
    "div",
    { "aria-hidden": "true", className: "max-w-[1400px] mx-auto w-full px-4 my-4 flex items-center gap-3" },
    e("span", { className: "flex-1 h-px bg-[#ffd54a]/40" }),
    e(NyArt, { name: "balloon", className: "block w-6" }),
    e(NyArt, { name: "popper", className: "block w-9" }),
    e("span", { className: "font-bd font-black text-2xl text-[#ffd54a] tracking-widest" }, "2027"),
    e(NyArt, { name: "popper", className: "block w-9 -scale-x-100" }),
    e(NyArt, { name: "balloon", className: "block w-6" }),
    e("span", { className: "flex-1 h-px bg-[#ffd54a]/40" }),
  );
// ===== NEWYEAR END =====
