const paths = {
  gentle:
    "M0,64 C240,96 480,32 720,48 C960,64 1200,96 1440,56 L1440,120 L0,120 Z",
  organic:
    "M0,32 C180,110 420,120 640,70 C860,20 1060,10 1250,60 C1340,84 1400,80 1440,64 L1440,120 L0,120 Z",
  uneven:
    "M0,70 C120,20 260,10 380,52 C500,94 560,110 700,80 C840,50 900,12 1060,28 C1220,44 1340,100 1440,48 L1440,120 L0,120 Z",
};

export default function WaveDivider({
  variant = "gentle",
  bg,
  fill,
}: {
  variant?: keyof typeof paths;
  bg: string;
  fill: string;
}) {
  return (
    <div
      style={{ background: bg, marginBottom: -1 }}
      className="relative leading-[0]"
    >
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        aria-hidden
        className="block h-[56px] w-full sm:h-[90px] lg:h-[120px]"
      >
        <path d={paths[variant]} style={{ fill }} />
      </svg>
    </div>
  );
}
