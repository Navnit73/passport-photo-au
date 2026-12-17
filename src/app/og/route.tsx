import { ImageResponse } from "next/og";

export const runtime = "nodejs";

function clean(value: string | null, fallback: string, max: number) {
  if (!value) return fallback;
  return value.replace(/[<>]/g, "").slice(0, max);
}

export function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const title = clean(searchParams.get("title"), "Australian passport photos, made to spec", 86);
  const kicker = clean(searchParams.get("kicker"), "Passport Photo AU", 44);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          background: "#0B1D3A",
          color: "#F6F5F1",
          padding: "64px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "100%",
            height: "100%",
            border: "1px solid rgba(246,245,241,0.16)",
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
                background: "#F6F5F1",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#0B1D3A",
                fontSize: "28px",
                fontWeight: 700,
              }}
            >
              AU
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: "25px", fontWeight: 600, letterSpacing: "-0.01em" }}>
                Passport Photo AU
              </span>
              <span style={{ fontSize: "16px", color: "#AEB8C8" }}>
                Australian passport, visa and ID photos
              </span>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "990px" }}>
            <span
              style={{
                fontSize: "20px",
                fontWeight: 500,
                color: "#F2C14E",
              }}
            >
              {kicker}
            </span>
            <span
              style={{
                fontSize: "64px",
                lineHeight: 1.02,
                fontWeight: 600,
                letterSpacing: "-0.03em",
              }}
            >
              {title}
            </span>
          </div>

          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span style={{ fontSize: "22px", color: "#C5CEDC" }}>
              Upload · engine checks · JPEG or 4 × 6 print sheet
            </span>
            <span
              style={{
                display: "flex",
                padding: "14px 22px",
                borderRadius: "12px",
                background: "#F2C14E",
                color: "#0B1D3A",
                fontSize: "20px",
                fontWeight: 600,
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
