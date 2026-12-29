// กรอบรายชื่อ Pre-rolls ในเมนู (แบบเดียวกับ The Dispensary) เรียงชื่อสั้นไปยาว
const preRollStrains = ["LEMON UPZ", "GRAPE SODA", "ROZAY CAKE", "SWEET OCTANE", "PERMANENT MARKER"];

const PreRollsBox = () => (
  <div className="border border-white/20 rounded-2xl shadow-xl overflow-hidden flex flex-col mb-6 break-inside-avoid bg-black/20 backdrop-blur-sm">
    <BoxHeader
      title="PRE-ROLLS"
      bgColor="#3d8fab"
      deco={SHOW_XMAS ? <XmSnowCap /> : null}
    />
    <div className="p-3 grid grid-cols-2 auto-rows-fr gap-2">
      {preRollStrains.map((name) => (
        <div key={name} className="bg-white/5 border border-white/10 rounded-lg min-h-[48px] px-3 py-2 flex items-center gap-2">
          <span className="text-primary text-xs shrink-0">●</span>
          <span className="font-bd font-black text-sm md:text-base text-white uppercase leading-tight">{name}</span>
        </div>
      ))}
    </div>
  </div>
);
