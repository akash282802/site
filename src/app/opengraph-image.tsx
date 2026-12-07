import { ImageResponse } from "next/og";

export const alt =
  "NagarSetu — AI-powered multilingual civic grievance redressal. Every civic complaint, one clear path.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#07080a",
          backgroundImage:
            "radial-gradient(circle at 78% 12%, rgba(205,247,109,0.18), rgba(7,8,10,0) 52%), radial-gradient(circle at 8% 92%, rgba(196,181,253,0.10), rgba(7,8,10,0) 46%)",
          padding: "68px 76px",
          color: "#eef1ec",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center" }}>
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 13,
              backgroundColor: "#cdf76d",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                width: 44,
                height: 44,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <div
                style={{
                  width: 27,
                  height: 14,
                  border: "2.6px solid #0b1204",
                  borderBottom: "none",
                  borderRadius: "14px 14px 0 0",
                }}
              />
              <div
                style={{
                  width: 34,
                  height: 3,
                  borderRadius: 3,
                  backgroundColor: "#0b1204",
                }}
              />
              <div
                style={{
                  display: "flex",
                  gap: 19,
                  marginTop: 1.5,
                }}
              >
                <div
                  style={{
                    width: 3,
                    height: 6.5,
                    borderRadius: 3,
                    backgroundColor: "#0b1204",
                  }}
                />
                <div
                  style={{
                    width: 3,
                    height: 6.5,
                    borderRadius: 3,
                    backgroundColor: "#0b1204",
                  }}
                />
              </div>
            </div>
          </div>
          <div
            style={{
              marginLeft: 14,
              fontSize: 34,
              fontWeight: 600,
              letterSpacing: "-0.04em",
            }}
          >
            NagarSetu
          </div>
          <div
            style={{
              marginLeft: "auto",
              fontSize: 16,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "#9ba4ac",
            }}
          >
            Civic grievance redressal
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              fontSize: 17,
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              color: "#cdf76d",
              marginBottom: 24,
            }}
          >
            <div
              style={{
                width: 8,
                height: 8,
                borderRadius: 8,
                backgroundColor: "#cdf76d",
              }}
            />
            For citizens and city teams
          </div>
          <div
            style={{
              fontSize: 82,
              lineHeight: 1.02,
              letterSpacing: "-0.05em",
              fontWeight: 600,
              display: "flex",
              flexDirection: "column",
            }}
          >
            <span>Every civic complaint.</span>
            <span style={{ color: "#cdf76d" }}>One clear path.</span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #1d2229",
            paddingTop: 24,
            fontSize: 20,
            color: "#9ba4ac",
          }}
        >
          <span>nagarsetu.in</span>
          <span>Text · Voice · Photo · Location</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
