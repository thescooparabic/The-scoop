/**
 * Logo Component - The Scoop
 * Design: Mixed Burgundy (#8B3A3A) and Black (#1A1A1A) letters
 * T, S, C, O = Burgundy
 * h, e, (space), c, o, o, p = Black
 * "الزبدة" = Black with Silver accents
 */

export default function Logo() {
  return (
    <div className="flex flex-col items-start gap-1">
      <div className="text-3xl font-bold tracking-wide">
        <span style={{ color: "#8B3A3A" }}>T</span>
        <span style={{ color: "#1A1A1A" }}>h</span>
        <span style={{ color: "#1A1A1A" }}>e</span>
        <span style={{ color: "#1A1A1A" }}> </span>
        <span style={{ color: "#8B3A3A" }}>S</span>
        <span style={{ color: "#1A1A1A" }}>c</span>
        <span style={{ color: "#1A1A1A" }}>o</span>
        <span style={{ color: "#1A1A1A" }}>o</span>
        <span style={{ color: "#8B3A3A" }}>p</span>
      </div>
      <div className="text-lg font-bold" style={{ color: "#1A1A1A" }}>
        <span>الزبدة</span>
        <span style={{ color: "#C0C0C0", marginLeft: "4px" }}>✨</span>
      </div>
    </div>
  );
}
