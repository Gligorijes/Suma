import { ImageResponse } from "next/og";

export const alt = "Suma — free, game-like math lessons";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "54px 66px",
          backgroundColor: "#f5efe4",
          backgroundImage:
            "linear-gradient(to right, rgba(21,32,51,0.07) 2px, transparent 2px), linear-gradient(to bottom, rgba(21,32,51,0.07) 2px, transparent 2px)",
          backgroundSize: "40px 40px",
          color: "#152033",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                width: 62,
                height: 62,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: "#2847e0",
                border: "4px solid #152033",
                borderRadius: 18,
                color: "#fffbf3",
                fontSize: 48,
                fontWeight: 800,
                lineHeight: 1,
              }}
            >
              +
            </div>
            <div style={{ display: "flex", fontSize: 54, fontWeight: 800, letterSpacing: -3 }}>
              suma
              <span style={{ color: "#ff6a45" }}>.</span>
            </div>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "12px 22px",
              borderRadius: 999,
              border: "3px solid #152033",
              backgroundColor: "#fffbf3",
              fontSize: 20,
              fontWeight: 700,
              letterSpacing: 2,
              textTransform: "uppercase",
            }}
          >
            Free forever · No account needed
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 48 }}>
          <div style={{ display: "flex", flexDirection: "column", width: 650 }}>
            <div style={{ display: "flex", fontSize: 76, fontWeight: 800, lineHeight: 0.98, letterSpacing: -4 }}>
              Math makes
            </div>
            <div style={{ display: "flex", fontSize: 76, fontWeight: 800, lineHeight: 0.98, letterSpacing: -4 }}>
              more sense when
            </div>
            <div style={{ display: "flex", fontSize: 76, fontWeight: 800, lineHeight: 0.98, letterSpacing: -4 }}>
              you <span style={{ color: "#2847e0", marginLeft: 16 }}>play</span>
              <span style={{ marginLeft: 16 }}>with it.</span>
            </div>
            <div style={{ display: "flex", marginTop: 24, fontSize: 26, lineHeight: 1.35, color: "#526075" }}>
              Short, game-like lessons from arithmetic and fractions through pre-algebra,
              factoring, first limits, and quadratics. Mistakes come back until they stick.
            </div>
          </div>

          <div
            style={{
              width: 360,
              display: "flex",
              flexDirection: "column",
              backgroundColor: "#fffbf3",
              border: "4px solid #152033",
              borderRadius: 32,
              padding: "30px 30px 26px",
              boxShadow: "10px 10px 0 #152033",
              transform: "rotate(2deg)",
            }}
          >
            <div style={{ display: "flex", fontSize: 18, fontWeight: 700, letterSpacing: 2, color: "#1a31a6" }}>
              TRY ONE NOW
            </div>
            <div style={{ display: "flex", marginTop: 16, fontSize: 46, fontWeight: 800, letterSpacing: -2 }}>
              24 + 37 = ?
            </div>
            <div style={{ display: "flex", gap: 14, marginTop: 22 }}>
              <div style={{ flex: 1, display: "flex", justifyContent: "center", padding: "16px 0", borderRadius: 18, border: "3px solid #152033", backgroundColor: "#d8f1e4", fontSize: 34, fontWeight: 800 }}>
                61
              </div>
              <div style={{ flex: 1, display: "flex", justifyContent: "center", padding: "16px 0", borderRadius: 18, border: "3px solid #ccc4b5", backgroundColor: "#ffffff", fontSize: 34, fontWeight: 800, color: "#526075" }}>
                51
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 20, fontSize: 18, fontWeight: 700, color: "#157457" }}>
              <span
                style={{
                  display: "flex",
                  padding: "5px 12px",
                  borderRadius: 999,
                  backgroundColor: "#1f9d76",
                  color: "#fffbf3",
                  fontSize: 17,
                  fontWeight: 800,
                }}
              >
                +10 XP
              </span>
              Break 37 into 30 + 7
            </div>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          {["10 questions a lesson", "Instant feedback", "Mistakes come back", "No ads. No paywall."].map((item) => (
            <div
              key={item}
              style={{
                display: "flex",
                padding: "11px 20px",
                borderRadius: 14,
                border: "3px solid #152033",
                backgroundColor: "#ffc947",
                fontSize: 20,
                fontWeight: 700,
              }}
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size },
  );
}
