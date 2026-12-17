import { ImageResponse } from "next/og";

export const runtime = "nodejs";

function clean(value: string | null, fallback: string, max: number) {
  if (!value) return fallback;
  return value.replace(/[<>]/g, "").slice(0, max);
}

function cleanAccent(value: string | null) {
  if (!value || !/^[0-9a-f]{6}$/i.test(value)) return "0F5D46";
  return value;
}

export function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const title = clean(searchParams.get("title"), "Australian passport photos, made to spec", 86);
  const kicker = clean(searchParams.get("kicker"), "Passport Photo AU", 44);
  const accent = cleanAccent(searchParams.get("accent"));

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          background: "#071F18",
          color: "#F4EFE3",
          padding: "64px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            backgroundImage: `radial-gradient(circle at 86% 16%, #${accent} 0, transparent 42%), radial-gradient(circle at 12% 100%, rgba(215,241,113,0.18), transparent 34%)`,
          }}
        />
        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "100%",
            height: "100%",
            border: "1px solid rgba(244,239,227,0.2)",
            borderRadius: "28px",
            padding: "44px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <div
              style={{
                width: "62px",
                height: "62px",
                borderRadius: "18px",
                background: "#F4EFE3",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#0B2E25",
                fontSize: "28px",
                fontWeight: 900,
              }}
            >
              AU
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: "25px", fontWeight: 800, letterSpacing: "-0.01em" }}>
                Passport Photo AU
              </span>
              <span style={{ fontSize: "13px", letterSpacing: "0.22em", color: "#A9C2AD" }}>
                AUSTRALIAN PHOTO TOOLS
              </span>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "990px" }}>
            <span
              style={{
                fontSize: "20px",
                fontWeight: 700,
                letterSpacing: "0.13em",
                color: "#D7F171",
                textTransform: "uppercase",
              }}
            >
              {kicker}
            </span>
            <span
              style={{
                fontSize: "64px",
                lineHeight: 1.02,
                fontWeight: 800,
                letterSpacing: "-0.045em",
              }}
            >
              {title}
            </span>
          </div>

          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span style={{ fontSize: "22px", color: "#C8D8C1" }}>
              Upload · engine checks · JPEG or 4 × 6 print sheet
            </span>
            <span
              style={{
                display: "flex",
                padding: "14px 22px",
                borderRadius: "9999px",
                background: "#D7F171",
                color: "#0B2E25",
                fontSize: "20px",
                fontWeight: 800,
              }}
            >
              passport-photo.au
            </span>
          </div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      headers: {
        "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=604800",
      },
    },
  );
}
