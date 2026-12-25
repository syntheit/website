import { Drawing, ink, type DrawingProps } from "./draw";

/** A city bicycle, to scale: 690mm wheels, 73° seat tube. */
export function Bicycle(props: DrawingProps) {
  return (
    <Drawing box={[336, 222]} strokeLinejoin="round" {...props}>
      <g stroke={ink.brown} strokeWidth={12}>
        <circle cx={70} cy={152} r={62} />
        <circle cx={266} cy={152} r={62} />
      </g>
      <circle cx={70} cy={152} r={8} fill={ink.brown} />
      <circle cx={266} cy={152} r={8} fill={ink.brown} />
      <g stroke={ink.burnt} strokeWidth={12}>
        <path d="M127 70L154 166L70 152L130 80" />
        <path d="M130 80L230 68M154 166L236 84" />
        <path d="M224 46L240 98Q246 122 266 152" />
      </g>
      <g stroke={ink.brown} strokeWidth={12} strokeLinecap="round">
        <path d="M127 70L119 42" />
        <path d="M225 48L218 24M190 28Q210 28 222 18" />
        <path d="M154 166L172 194" />
      </g>
      <path
        d="M96 30H146Q152 30 150 37Q136 42 122 46H104Q92 44 96 30Z"
        fill={ink.brown}
      />
      <circle
        cx={154}
        cy={166}
        r={17}
        fill={ink.orange}
        stroke={ink.brown}
        strokeWidth={8}
      />
      <path
        d="M164 198H186"
        stroke={ink.brown}
        strokeWidth={9}
        strokeLinecap="round"
      />
    </Drawing>
  );
}
