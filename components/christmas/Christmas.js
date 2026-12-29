// ===== XMAS START =====
// ธีมคริสต์มาส (ชั่วคราว) — ลบบล็อกนี้ + จุดที่มีคอมเมนต์ "XMAS" + CSS บล็อก XMAS
// หรือตั้ง SHOW_XMAS = false เพื่อปิดทันที (ปิดเองอัตโนมัติหลัง XMAS_END)
// คอนเซ็ปต์: "Ape-mas" หมวกซานตาบนตัว F + หิมะ + ไฟราวสีแบรนด์
const XMAS_END = new Date("2027-01-04T00:00:00+07:00");
const SHOW_XMAS = !SHOW_NY && new Date() < XMAS_END; // NEWYEAR: ธีมปีใหม่มาแทน

const XM_SVG = {
  santa: `<svg viewBox="0 0 72 56" style="display:block;width:100%;height:auto"><path d="M8 42C12 18 28 6 44 8C58 10 64 22 66 36L55 32C54 36 52 40 50 43Z" fill="#d7263d" stroke="#1b1040" stroke-width="3" stroke-linejoin="round"/><path d="M44 8C38 14 34 22 34 30" fill="none" stroke="#1b1040" stroke-opacity=".3" stroke-width="3" stroke-linecap="round"/><rect x="3" y="39" width="52" height="13" rx="6.5" fill="#f5f0ff" stroke="#1b1040" stroke-width="3"/><circle cx="64" cy="39" r="7" fill="#f5f0ff" stroke="#1b1040" stroke-width="3"/></svg>`,
  tree: `<svg viewBox="0 0 60 68" style="display:block;width:100%;height:auto"><rect x="25" y="54" width="10" height="11" fill="#8a5a2b" stroke="#1b1040" stroke-width="3"/><path d="M30 8L45 27H38L50 42H42L55 57H5L18 42H10L22 27H15Z" fill="#1f8f5f" stroke="#1b1040" stroke-width="3" stroke-linejoin="round"/><circle cx="26" cy="32" r="3" fill="#ffd54a"/><circle cx="37" cy="44" r="3" fill="#d7263d"/><circle cx="20" cy="50" r="3" fill="#c6dc3b"/><path d="M30 1L32.5 6L38 6.8L34 10.6L35 16L30 13.4L25 16L26 10.6L22 6.8L27.5 6Z" fill="#ffd54a" stroke="#1b1040" stroke-width="2" stroke-linejoin="round"/></svg>`,
  gift: `<svg viewBox="0 0 60 60" style="display:block;width:100%;height:auto"><rect x="9" y="26" width="42" height="30" rx="3" fill="#d7263d" stroke="#1b1040" stroke-width="3"/><rect x="5" y="17" width="50" height="11" rx="3" fill="#e8465a" stroke="#1b1040" stroke-width="3"/><rect x="26" y="17" width="8" height="39" fill="#c6dc3b" stroke="#1b1040" stroke-width="2"/><path d="M30 17C22 2 10 8 17 14C20 17 30 17 30 17C30 17 40 17 43 14C50 8 38 2 30 17Z" fill="#c6dc3b" stroke="#1b1040" stroke-width="3" stroke-linejoin="round"/></svg>`,
  moon: `<svg viewBox="0 0 64 64" style="display:block;width:100%;height:auto"><path d="M40 14C24 16 13 28 13 41C13 53 23 61 35 61C43 61 50 57 54 51C40 53 30 44 30 32C30 25 33 19 40 14Z" fill="#ffe066" stroke="#1b1040" stroke-width="3" stroke-linejoin="round"/><path d="M22 24C22 10 36 2 46 6C52 9 55 15 55 22L48 19C45 19 40 20 36 23Z" fill="#d7263d" stroke="#1b1040" stroke-width="3" stroke-linejoin="round"/><path d="M19 25L39 20" stroke="#1b1040" stroke-width="10" stroke-linecap="round"/><path d="M19 25L39 20" stroke="#f5f0ff" stroke-width="5" stroke-linecap="round"/><circle cx="55" cy="23" r="5" fill="#f5f0ff" stroke="#1b1040" stroke-width="2.5"/></svg>`,
  star: `<svg viewBox="0 0 60 60" style="display:block;width:100%;height:auto"><path d="M30 4L37.5 21L56 23L42 35.5L46 54L30 44.5L14 54L18 35.5L4 23L22.5 21Z" fill="#ffd54a" stroke="#1b1040" stroke-width="3" stroke-linejoin="round"/></svg>`,
};

// หิมะเกาะบนหัวการ์ด (ทำซ้ำแนวนอน)
const XM_SNOWCAP_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 14" preserveAspectRatio="none"><path d="M0 0H48V5C44 5 43 11 37 11C31 11 31 6 24 6C18 6 18 13 11 13C5 13 5 5 0 5Z" fill="#f5f0ff"/></svg>`;
// สายไฟราวหนึ่งช่วง
const XM_WIRE_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 56 20"><path d="M0 2Q28 18 56 2" fill="none" stroke="#1f8f5f" stroke-width="2"/></svg>`;
const XM_BULB_COLORS = ["#ff5a6e", "#c6dc3b", "#ffd54a", "#59d3ff"];

// ไอคอนข้างชื่อหัวหมวด
const XM_EMBLEM = {
  sativa: "tree",
  indica: "moon",
  hybrid: "gift",
  compound: "star",
};

const XmArt = ({ name, className, style }) => (
  <span
    aria-hidden="true"
    className={className}
    style={style}
    dangerouslySetInnerHTML={{ __html: XM_SVG[name] }}
  />
);

const XmSnowCap = () => (
  <span
    aria-hidden="true"
    className="absolute top-0 left-0 right-0 h-[11px] pointer-events-none"
    style={{
      backgroundImage: `url("data:image/svg+xml,${encodeURIComponent(XM_SNOWCAP_SVG)}")`,
      backgroundRepeat: "repeat-x",
      backgroundSize: "40px 11px",
    }}
  />
);

const XmLights = () => (
  <div className="absolute top-0 inset-x-0 h-[30px] overflow-hidden flex justify-center">
    {Array.from({ length: 48 }, (_, i) => {
      const color = XM_BULB_COLORS[i % XM_BULB_COLORS.length];
      return (
        <span
          key={i}
          className="relative shrink-0 w-[56px] h-[30px]"
          style={{
            backgroundImage: `url("data:image/svg+xml,${encodeURIComponent(XM_WIRE_SVG)}")`,
            backgroundSize: "56px 20px",
            backgroundRepeat: "no-repeat",
          }}
        >
          <span className="absolute left-[25px] top-[8px] w-[6px] h-[4px] bg-[#1b1040]" />
          <span
            className="xm-bulb absolute left-[23px] top-[11px] w-[10px] h-[14px] rounded-full"
            style={{
              background: color,
              boxShadow: `0 0 9px 2px ${color}`,
              animationDelay: `${(i % 4) * -0.6}s`,
            }}
          />
        </span>
      );
    })}
  </div>
);

const XmasSky = () => (
  <div
    aria-hidden="true"
    className="absolute inset-x-0 top-0 h-[230px] overflow-hidden pointer-events-none"
    style={{
      background:
        "radial-gradient(ellipse at 50% 0%, rgba(215,38,61,.28), transparent 62%)",
    }}
  >
    <XmLights />
  </div>
);

const XmasStrip = () => (
  <div
    aria-hidden="true"
    className="max-w-[1400px] mx-auto w-full px-4 my-4 flex items-end gap-3"
  >
    <span className="flex-1 h-px bg-[#ffd54a]/40 self-center" />
    <XmArt name="gift" className="block w-8" />
    <XmArt name="tree" className="block w-10" />
    <XmArt name="star" className="block w-8" />
    <XmArt name="tree" className="block w-10" />
    <XmArt name="gift" className="block w-8" />
    <span className="flex-1 h-px bg-[#ffd54a]/40 self-center" />
  </div>
);
// หิมะชั้นหน้าสุด ตกทั้งจอต่อเนื่อง (ไม่บังการกด)
const XmasSnow = () => (
  <div
    aria-hidden="true"
    className="fixed inset-0 overflow-hidden pointer-events-none z-30"
  >
    {Array.from({ length: 44 }, (_, i) => {
      const size = 3 + (i % 4) * 1.3;
      const dur = 8 + (i % 7) * 1.3;
      return (
        <span
          key={i}
          className="xm-snow"
          style={{
            left: `${(i * 56.98 + 3) % 100}%`,
            width: size,
            height: size,
            opacity: 0.55 + (i % 3) * 0.15,
            animationDuration: `${dur}s`,
            animationDelay: `${-((i * 0.7549) % 1) * dur}s`,
          }}
        />
      );
    })}
  </div>
);
// ===== XMAS END =====
