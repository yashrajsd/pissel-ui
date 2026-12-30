const shapes = {
  voice: [
    "0001000",
    "0101010",
    "0101110",
    "1111111",
    "0101110",
    "0101010",
    "0001000",
  ],
  logo: [
    "00111000",
    "01111110",
    "11000111",
    "11000111",
    "11111110",
    "11111000",
    "11000000",
    "11000000",
  ],
  star: [
    "0001000",
    "0001000",
    "0011100",
    "1111111",
    "0011100",
    "0001000",
    "0001000",
  ],
  windows: [
    "1110111",
    "1110111",
    "1110111",
    "0000000",
    "1110111",
    "1110111",
    "1110111",
  ],
  mac: [
    "0000110",
    "0001100",
    "0110110",
    "1111111",
    "1111100",
    "1111110",
    "0110110",
  ],
  linux: [
    "0011100",
    "0010100",
    "0011100",
    "0110110",
    "0100010",
    "1100011",
    "0111110",
  ],
  arrow: [
    "0001000",
    "0001000",
    "0101010",
    "0011100",
    "0001000",
    "0000000",
    "1111111",
  ],
  check: [
    "0000000",
    "0000001",
    "0000011",
    "1000110",
    "1101100",
    "0111000",
    "0010000",
  ],
  up: [
    "0001000",
    "0011100",
    "0101010",
    "1001001",
    "0001000",
    "0001000",
    "0001000",
  ],
};
export default function PixelSprite({ name }: { name: keyof typeof shapes }) {
  let a = shapes[name];
  return (
    <svg
      aria-hidden
      viewBox={"0 0 " + a[0].length + " " + a.length}
      width="1em"
      height="1em"
      shapeRendering="crispEdges"
      fill="currentColor"
    >
      {a.flatMap((r, y) =>
        [...r].map(
          (c, x) =>
            c === "1" && (
              <rect key={10 * y + x} x={x} y={y} width="1" height="1" />
            ),
        ),
      )}
    </svg>
  );
}

export function Cursor() {
  const outline =
    "M0 0H14V14H28V28H42V42H56V56H70V70H84V84H98V98H112V112H126V126H140V140H98V154H112V182H126V196H112V210H84V196H70V168H56V154H42V168H28V182H14V196H0Z";
  return (
    <svg className="cursorArt" viewBox="-60 -45 260 310" aria-hidden>
      <defs>
        <linearGradient id="edge" x2=".3" y2="1">
          <stop stopColor="#5620af" />
          <stop offset=".43" stopColor="#281364" />
          <stop offset=".68" stopColor="#8b39fa" />
          <stop offset="1" stopColor="#290764" />
        </linearGradient>
        <linearGradient id="glass" x2=".35" y2="1">
          <stop stopColor="white" />
          <stop offset=".34" stopColor="#fffaff" />
          <stop offset=".65" stopColor="#eac6ff" />
          <stop offset=".82" stopColor="#b391ff" />
          <stop offset="1" stopColor="#ffeaff" />
        </linearGradient>
      </defs>
      <g transform="rotate(-12 70 105)">
        {Array.from({ length: 19 }, (_, i) => (
          <path
            key={i}
            transform={"translate(" + (i - 18) * 0.84 + " " + (18 - i) + ")"}
            d={outline}
            fill="url(#edge)"
            stroke="url(#edge)"
            strokeWidth="12"
          />
        ))}
        <path d={outline} stroke="#a462ff" strokeWidth="10" fill="#a462ff" />
        <path d={outline} stroke="white" strokeWidth="5" fill="url(#glass)" />
        <path
          fill="white"
          opacity=".5"
          d="M4 5H10V19H24V33H38V47H52V61H66V75H80V89H94V103H108V117H122V131H136V135H110V124H96V110H82V96H68V82H54V68H40V54H26V40H12V26H4Z"
        />
        <path
          fill="#9460ff"
          opacity=".45"
          d="M3 118H17V132H31V146H17V164H10V178H3ZM31 104H45V118H31ZM57 132H71V146H57ZM74 161H88V175H74Z"
        />
      </g>
    </svg>
  );
}
