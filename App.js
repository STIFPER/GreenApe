const { useState, useEffect } = React;

const App = () => {
  const SHOW_COMPOUND_GENETICS = true;

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showPromoModal, setShowPromoModal] = useState(true);

  const monthNames = [
    "JANUARY",
    "FEBRUARY",
    "MARCH",
    "APRIL",
    "MAY",
    "JUNE",
    "JULY",
    "AUGUST",
    "SEPTEMBER",
    "OCTOBER",
    "NOVEMBER",
    "DECEMBER",
  ];
  const currentDate = SITE_NOW; // NEWYEAR
  const currentMonthYear = `${monthNames[currentDate.getMonth()]} ${currentDate.getFullYear()}`;

  // อันดับความสำคัญ: มีครบทั้ง 1G/3.5G ก่อน > มีแค่ 1G > มีแค่ 3.5G
  // ตัวที่หมดสต๊อกทั้งคู่ (เช่น รอเติมสต๊อก) จะถูกซ่อนจากเมนู แต่ยังเก็บข้อมูลไว้ใน products
  const stockRank = (p) => {
    const has1 = p.stock1 !== false;
    const has35 = p.stock35 !== false;
    if (has1 && has35) return 0;
    if (has1 && !has35) return 1;
    if (!has1 && has35) return 2;
    return 3;
  };
  // ป้าย: BEST SELLER ขึ้นก่อนเสมอ ตามด้วย NEW แล้วค่อยเรียงตามสต๊อก
  const tagRank = (p) => {
    const tags = p.tags || [];
    if (tags.includes("BEST SELLER")) return 0;
    if (tags.includes("NEW")) return 1;
    // Buy 1 Get 1 อยู่ล่างสุดของกล่อง เหมือนเมนู The Dispensary
    if (tags.some((t) => t.includes("BUY 1"))) return 3;
    return 2;
  };
  const forMenu = (cat) =>
    products
      .filter((p) => p.cat === cat && stockRank(p) !== 3)
      .sort((a, b) => {
        const tagDiff = tagRank(a) - tagRank(b);
        if (tagDiff !== 0) return tagDiff;
        return stockRank(a) - stockRank(b);
      });

  const sativa = forMenu("SATIVA");
  const indica = forMenu("INDICA");
  const hybrid = forMenu("HYBRID");
  const cbd = forMenu("CBD");
  const compoundGenetics = forMenu("COMPOUND_GENETICS");

  const allSections = [
    { id: "sativa", title: "SATIVA", color: "#9e9e5e", data: sativa },
    { id: "indica", title: "INDICA", color: "#4a5585", data: indica },
    { id: "hybrid", title: "HYBRID", color: "#9e7b5e", data: hybrid },
    { id: "cbd", title: "CBD", color: "#9e5e97", data: cbd },
  ];

  if (SHOW_COMPOUND_GENETICS) {
    allSections.push({
      id: "compound",
      title: "COMPOUND GENETICS",
      color: "#112237",
      data: compoundGenetics,
      isCompound: true,
    });
  }

  const activeSections = allSections.filter((s) => s.data.length > 0);

  const renderSection = (section) => (
    <div
      key={section.id}
      className={`border rounded-2xl shadow-xl overflow-hidden flex flex-col mb-6 break-inside-avoid ${SHOW_HALLOWEEN ? "relative hw-glow" : ""} ${section.isCompound ? "border-[#c8c7c7]/30 shadow-[0_10px_30px_rgba(17,34,55,0.8)] bg-[#112237]" : SHOW_HALLOWEEN ? "border-[#c6dc3b]/35 bg-black/20 backdrop-blur-sm" : SHOW_XMAS || SHOW_NY ? "border-[#ffd54a]/35 bg-black/20 backdrop-blur-sm" : "border-white/20 bg-black/20 backdrop-blur-sm"}`}
    >
      <BoxHeader
        title={section.title}
        bgColor={section.color}
        isCompound={section.isCompound}
        // HALLOWEEN: ไอคอนข้างชื่อหมวด
        extra={
          SHOW_HALLOWEEN && HW_EMBLEM[section.id] ? (
            <HwArt
              name={HW_EMBLEM[section.id]}
              className="block w-6 shrink-0"
            />
          ) : SHOW_NY && NY_EMBLEM[section.id] ? (
            // NEWYEAR: ไอคอนข้างชื่อหมวด
            <NyArt name={NY_EMBLEM[section.id]} className="block w-6 shrink-0 text-white" />
          ) : SHOW_XMAS && XM_EMBLEM[section.id] ? (
            // XMAS: ไอคอนข้างชื่อหมวด
            <XmArt
              name={XM_EMBLEM[section.id]}
              className="block w-6 shrink-0"
            />
          ) : null
        }
        // HALLOWEEN: เมือกเขียวหยดจากหัวการ์ด
        deco={
          SHOW_HALLOWEEN ? (
            <HwDrip className="absolute left-0 right-0 -bottom-[16px] h-[16px] z-10" />
          ) : SHOW_NY ? (
            // NEWYEAR: พู่ฟอยล์บนหัวการ์ด
            <NyFringe />
          ) : SHOW_XMAS ? (
            // XMAS: หิมะเกาะหัวการ์ด
            <XmSnowCap />
          ) : null
        }
      />
      <div className="p-3 space-y-1">
        {section.data.map((p, idx) => (
          <ProductCard
            key={idx}
            product={p}
            onClick={setSelectedProduct}
            theme={section.isCompound ? "compound" : "default"}
          />
        ))}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col pb-10 relative">
      {/* HALLOWEEN: ฉากหลัง (ใยแมงมุม + ค้างคาวบิน) */}
      {SHOW_HALLOWEEN && <HalloweenSky />}
      {/* NEWYEAR: พลุและกระดาษโปรย */}
      {SHOW_NY && <NewYearSky />}
      {SHOW_NY && <NewYearConfetti />}
      {/* XMAS: ไฟราว หิมะตก */}
      {SHOW_XMAS && <XmasSky />}
      {SHOW_XMAS && <XmasSnow />}
      <PromoModal
        isOpen={showPromoModal}
        onClose={() => setShowPromoModal(false)}
      />

      <header
        className={`max-w-[1400px] mx-auto w-full px-4 pt-8 pb-6 text-center flex flex-col items-center justify-center gap-3${SHOW_HALLOWEEN || SHOW_XMAS || SHOW_NY ? " relative" : ""}`}
      >
        {/* HALLOWEEN: ข้อความต้อนรับเหนือโลโก้ */}
        {SHOW_HALLOWEEN && (
          <p className="font-bd font-bold text-[10px] md:text-xs text-[#ff7518] uppercase tracking-[0.35em] -mb-1">
            Happy Ape-loween
          </p>
        )}
        {/* NEWYEAR: ข้อความต้อนรับ */}
        {SHOW_NY && (
          <p className="relative font-bd font-bold text-xs md:text-sm text-[#ffd54a] uppercase tracking-[0.35em] mt-1">
            Happy Ape New Year
          </p>
        )}
        {/* XMAS: ข้อความต้อนรับ */}
        {SHOW_XMAS && (
          <p className="relative font-bd font-bold text-[10px] md:text-xs text-[#ffd54a] uppercase tracking-[0.35em] mt-1">
            Merry Ape-mas
          </p>
        )}
        <img
          src="./assets/Green Ape Logo.png"
          alt="Green Ape Logo"
          className="h-8 md:h-10 w-auto max-w-[220px] object-contain drop-shadow-md hover:scale-105 transition-transform duration-300"
        />
        <h1 className="font-bd font-black text-[40px] md:text-[48px] text-primary uppercase leading-none tracking-tight drop-shadow-lg">
          {/* XMAS: หมวกซานตาบนตัว F */}
          {/* NEWYEAR: หมวกปาร์ตี้บนตัว F */}
          {SHOW_NY ? (
            <>
              <span className="relative inline-block">
                FLOWER
                <NyArt
                  name="hat"
                  className="absolute block w-7 md:w-8 -left-[9px] md:-left-[11px] -top-[22px] md:-top-[26px] pointer-events-none"
                  style={{ transform: "rotate(-18deg)" }}
                />
              </span>{" "}
              MENU
            </>
          ) : SHOW_XMAS ? (
            <>
              <span className="relative inline-block">
                FLOWER
                <XmArt
                  name="santa"
                  className="absolute block w-9 md:w-11 -left-[11px] md:-left-[13px] -top-[23px] md:-top-[28px] pointer-events-none"
                  style={{ transform: "rotate(-12deg)" }}
                />
              </span>{" "}
              MENU
            </>
          ) : (
            "FLOWER MENU"
          )}
        </h1>
        <p
          className={`font-bd font-bold text-sm md:text-base uppercase tracking-[0.2em] px-6 py-1.5 rounded-full shadow-lg ${SHOW_HALLOWEEN ? "bg-[#ff7518] text-[#1b1040]" : SHOW_XMAS ? "bg-[#d7263d] text-white" : SHOW_NY ? "bg-[#ffd54a] text-[#1b1040]" : "bg-tertiary text-white"}`}
        >
          {currentMonthYear}
        </p>
        {/* HALLOWEEN: ฟักทอง ผี แมงมุมที่หัวเว็บ */}
        {SHOW_HALLOWEEN && <HalloweenHeaderArt />}
      </header>

      <main className="max-w-[1400px] mx-auto w-full px-4 mb-4 md:columns-2 md:gap-6">
        {activeSections.map(renderSection)}
        <PreRollsBox />
      </main>

      {/* HALLOWEEN: แถบคั่น */}
      {SHOW_HALLOWEEN && <HalloweenStrip />}
      {/* XMAS: แถบคั่น */}
      {SHOW_XMAS && <XmasStrip />}
      {SHOW_NY && <NewYearStrip />}

      <section className="max-w-[1400px] mx-auto w-full px-4">
        <PartyPackPromo />
      </section>

      <section className="max-w-[1400px] mx-auto w-full px-4">
        <PreRollsPromo />
      </section>

      <section className="max-w-[1400px] mx-auto w-full px-4">
        <CbdOilPromo />
      </section>

      {/* HALLOWEEN: แถบคั่นท้ายหน้า */}
      {SHOW_HALLOWEEN && <HalloweenStrip />}
      {/* XMAS: แถบคั่นท้ายหน้า */}
      {SHOW_XMAS && <XmasStrip />}
      {SHOW_NY && <NewYearStrip />}

      {!showPromoModal && (
        <button
          onClick={() => setShowPromoModal(true)}
          className="fixed bottom-6 right-6 md:bottom-8 md:right-8 bg-[#e8246e] text-white px-4 py-3 rounded-full shadow-[0_4px_20px_rgba(232,36,110,0.5)] flex items-center justify-center gap-2 hover:scale-110 transition-transform duration-300 z-40 border border-white/30 group animate-popup"
        >
          <SvgPromoOffer />
          <span className="font-bd font-bold text-sm md:text-base uppercase tracking-widest mt-0.5 drop-shadow-sm">
            Offers
          </span>
        </button>
      )}
    </div>
  );
};

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
