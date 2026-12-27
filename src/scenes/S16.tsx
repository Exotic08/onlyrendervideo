import {Img, Easing, interpolate, staticFile, useCurrentFrame} from "remotion";
import roster from "../data/class11a1.json";

const navy = "#081723";
const paper = "#f4f1e7";

export const S16 = () => {
  const frame = useCurrentFrame();

  return (
    <div style={{position: "absolute", inset: 0, overflow: "hidden", background: navy}}>
      <Img
        src={staticFile("scenes/S15.png")}
        data-plate="S15"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          opacity: interpolate(frame, [0, 15, 40], [0.15, 0.52, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      />
      <div style={{position: "absolute", inset: 0, backgroundColor: "rgba(5, 16, 26, 0.68)"}} />

      <div
        style={{
          position: "absolute",
          left: 415,
          top: 36,
          width: 1090,
          height: 604,
          padding: "17px 17px 0",
          boxSizing: "border-box",
          backgroundColor: paper,
          boxShadow: "0 22px 54px rgba(0, 0, 0, 0.36)",
          rotate: interpolate(frame, [0, 105], ["2deg", "-0.6deg"], {
            easing: Easing.bezier(0.16, 1, 0.3, 1),
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          scale: interpolate(frame, [0, 108], [0.7, 1], {
            easing: Easing.bezier(0.16, 1, 0.3, 1),
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            output: "perceptual-scale",
          }),
        }}
      >
        <Img
          src={staticFile("scenes/S15.png")}
          style={{display: "block", width: "100%", height: 515, objectFit: "cover"}}
        />
        <div
          data-safe="title"
          style={{
            height: 54,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#26333a",
            fontFamily: "Lora, Georgia, serif",
            fontStyle: "italic",
            fontWeight: 700,
            fontSize: 25,
          }}
        >
          Trường THPT Đình Lập · Giáng sinh 2026
        </div>
      </div>

      <div style={{position: "absolute", left: 112, right: 112, top: 663}}>
        <div
          data-safe="subtitle"
          style={{
            color: paper,
            textAlign: "center",
            fontFamily: "Lora, Georgia, serif",
            fontSize: 24,
            lineHeight: "30px",
            fontWeight: 700,
          }}
        >
          37 học trò · một gia đình · Cô Mai là người thứ ba mươi tám
        </div>
        <div
          style={{
            marginTop: 13,
            display: "grid",
            gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
            columnGap: 28,
          }}
        >
          {roster.squads.map((squad) => (
            <div key={squad.id} style={{minWidth: 0, color: paper}}>
              <div
                data-safe="squad"
                style={{
                  minHeight: 40,
                  fontFamily: "Be Vietnam Pro, Arial, sans-serif",
                  fontSize: 16,
                  lineHeight: "20px",
                  fontWeight: 700,
                }}
              >
                {`${squad.name} · ${squad.title}`}
              </div>
              {squad.members.map((member) => (
                <div
                  key={member.id}
                  data-safe="student"
                  style={{
                    height: 21,
                    whiteSpace: "nowrap",
                    fontFamily: "Be Vietnam Pro, Arial, sans-serif",
                    fontSize: 16,
                    lineHeight: "21px",
                    fontWeight: 400,
                  }}
                >
                  {member.name}
                </div>
              ))}
            </div>
          ))}
        </div>
        <div
          data-safe="teacher"
          style={{
            marginTop: 11,
            textAlign: "center",
            color: "#dce6e9",
            fontFamily: "Lora, Georgia, serif",
            fontSize: 18,
            lineHeight: "24px",
            fontStyle: "italic",
          }}
        >
          Và Cô Triệu Thị Bích Mai, người đã gọi tên chúng tôi
        </div>
      </div>
    </div>
  );
};
