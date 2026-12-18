const AVATARS = [
  { src: "/images/A1DF6ht23pYXDCDL0Nnx0FMUM.png", alt: "User 1" },
  { src: "/images/yuciOPKTkbm8yw4kfBRCL1r8w.png", alt: "User 2" },
  { src: "/images/C7t5A4JkTsB9Ue79cYzZZRIGStw.png", alt: "User 3" },
];

export default function AvatarGroup({ size = 28 }) {
  return (
    <span className="avatar-group" aria-hidden="true">
      {AVATARS.map((av, idx) => (
        <img
          key={av.src}
          src={av.src}
          alt={av.alt}
          className="avatar-group-img"
          style={{
            width: size,
            height: size,
            marginLeft: idx === 0 ? 0 : -Math.round(size * 0.3),
            zIndex: idx + 1,
          }}
        />
      ))}
    </span>
  );
}
