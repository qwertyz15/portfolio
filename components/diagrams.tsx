import type { CSSProperties, ReactNode } from "react";
import type { DiagramName } from "@/content";

// Every diagram loops in three phases that line up with its three numbered steps:
// ph1/d1 = step 1, ph2/d2 = step 2, ph3/d3 = step 3. The keyframes live in globals.css.
const v = (o: Record<string, string>) => o as CSSProperties;

function Svg({ label, h = 210, children }: { label: string; h?: number; children: ReactNode }) {
  return (
    <svg viewBox={`0 0 480 ${h}`} role="img" aria-label={label}>
      {children}
    </svg>
  );
}

function Doc({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect className="bx" x={x} y={y} width="46" height="34" rx="5" />
      <path className="ln faint" d={`M${x + 8} ${y + 10}h30M${x + 8} ${y + 17}h22M${x + 8} ${y + 24}h27`} />
    </g>
  );
}

function Check({ x, y }: { x: number; y: number }) {
  return <path className="ln acc-s thick" d={`M${x} ${y}l4 4l8 -9`} />;
}

function Rag() {
  const dots = [];
  for (let i = 0; i < 4; i++)
    for (let j = 0; j < 3; j++) dots.push(<circle key={`${i}-${j}`} className="soft" cx={198 + i * 22} cy={78 + j * 22} r="3.2" />);
  const chunks: [number, number, number, number, number][] = [
    [198, 78, -150, -34, 0],
    [242, 100, -190, 0, 0.4],
    [220, 122, -170, 30, 0.8],
    [264, 78, -215, -30, 1.2],
  ];
  return (
    <Svg label="Documents are chunked into a vector index. A question retrieves passages and may call a tool. The answer is checked against its sources.">
      <Doc x={16} y={36} />
      <Doc x={16} y={84} />
      <Doc x={16} y={132} />
      <text x="16" y="196">docs · sites · data</text>
      <rect className="bx" x="178" y="56" width="106" height="88" rx="10" />
      {dots}
      <text x="231" y="166" textAnchor="middle">vector index</text>
      {chunks.map(([x, y, fx, fy, dl], k) => (
        <rect key={k} className="acc fly" x={x - 6} y={y - 4} width="12" height="8" rx="2"
          style={v({ "--fx": `${fx}px`, "--fy": `${fy}px`, "--dl": `${dl}s` })} />
      ))}

      <g className="ph2">
        <rect className="bx" x="330" y="16" width="134" height="32" rx="16" />
        <text className="t-ink" x="346" y="36">a question</text>
        <circle className="acc" cx="198" cy="122" r="5" />
        <circle className="acc" cx="264" cy="100" r="5" />
        <rect className="bx" x="330" y="152" width="134" height="34" rx="8" />
        <text x="346" y="173">calls an API tool</text>
      </g>
      <path className="ln d2" pathLength={1} d="M330 32C306 32 300 64 284 74" />
      <path className="ln d2" pathLength={1} d="M284 130C304 140 310 168 330 169" />

      <g className="ph3">
        <rect className="bx acc-s" x="330" y="70" width="134" height="58" rx="10" />
        <text className="t-ink" x="346" y="94">answer</text>
        <text x="346" y="113">+ sources</text>
        <Check x={438} y={98} />
      </g>
      <path className="ln acc-s d3" pathLength={1} d="M284 100H330" />
    </Svg>
  );
}

function Bars({ x, y, w, cls }: { x: number; y: number; w: number[]; cls: string }) {
  return (
    <g className={cls}>
      {w.map((width, i) => (
        <rect key={i} className={cls.includes("hot") ? "acc" : "soft"} x={x} y={y + i * 9} width={width} height="5" rx="2.5" />
      ))}
    </g>
  );
}

function Hybrid() {
  return (
    <Svg label="A query goes to keyword search and vector search; the results are fused and reranked; the answer cites its sources.">
      <rect className="bx" x="16" y="86" width="72" height="38" rx="8" />
      <text className="t-ink" x="52" y="109" textAnchor="middle">query</text>

      <rect className="bx" x="140" y="20" width="122" height="64" rx="8" />
      <text className="t-ink" x="152" y="40">BM25</text>
      <Bars x={152} y={52} w={[92, 70, 50]} cls="ph1" />
      <rect className="bx" x="140" y="126" width="122" height="64" rx="8" />
      <text className="t-ink" x="152" y="146">vectors</text>
      <Bars x={152} y={158} w={[80, 88, 46]} cls="ph1" />
      <text x="201" y="108" textAnchor="middle" className="ph1">exact · meaning</text>
      <path className="ln d1" pathLength={1} d="M88 105C114 105 112 52 140 52" />
      <path className="ln d1" pathLength={1} d="M88 105C114 105 112 158 140 158" />

      <rect className="bx" x="300" y="68" width="84" height="74" rx="8" />
      <text className="t-ink" x="312" y="88">fuse</text>
      <text x="312" y="103">rerank</text>
      <Bars x={312} y={114} w={[58, 44, 30]} cls="ph2 hot" />
      <path className="ln d2" pathLength={1} d="M262 52C284 52 280 88 300 92" />
      <path className="ln d2" pathLength={1} d="M262 158C284 158 280 122 300 118" />

      <g className="ph3">
        <rect className="bx acc-s" x="404" y="76" width="66" height="58" rx="8" />
        <text className="t-ink" x="414" y="99">answer</text>
        <text className="t-acc" x="414" y="118">[1] [2]</text>
      </g>
      <path className="ln acc-s d3" pathLength={1} d="M384 105H404" />
    </Svg>
  );
}

function Agent() {
  const tools: [string, number][] = [["leave", 24], ["employee", 86], ["policy · RAG", 148]];
  return (
    <Svg label="A request becomes a plan; the agent calls the leave and employee tools; it finishes the task and keeps the conversation in memory.">
      <rect className="bx" x="16" y="16" width="124" height="34" rx="17" />
      <text className="t-ink" x="32" y="37">Take Friday off</text>

      <rect className="bx" x="16" y="66" width="124" height="112" rx="10" />
      <text className="t-ink" x="30" y="88">plan</text>
      <g className="ph1">
        <text x="30" y="112">1  check balance</text>
        <text x="30" y="132">2  apply leave</text>
        <text x="30" y="152">3  confirm</text>
      </g>

      {tools.map(([name, y]) => (
        <g key={name}>
          <rect className="bx" x="214" y={y} width="112" height="38" rx="8" />
          <text x="230" y={y + 23}>{name}</text>
        </g>
      ))}
      <g className="ph2">
        <rect className="none acc-s thick" x="214" y="24" width="112" height="38" rx="8" />
        <rect className="none acc-s thick" x="214" y="86" width="112" height="38" rx="8" />
      </g>
      <path className="ln d2" pathLength={1} d="M140 110C178 110 178 43 214 43" />
      <path className="ln d2" pathLength={1} d="M140 116C178 116 178 105 214 105" />

      <g className="ph3">
        <rect className="bx acc-s" x="364" y="66" width="100" height="62" rx="10" />
        <text className="t-ink" x="378" y="91">done</text>
        <Check x={436} y={82} />
        <text x="378" y="111">memory kept</text>
      </g>
      <path className="ln acc-s d3" pathLength={1} d="M326 43C346 43 344 90 364 92" />
      <path className="ln acc-s d3" pathLength={1} d="M326 105H364" />
    </Svg>
  );
}

function Vlm() {
  const frames = [0, 1, 2, 3];
  const tags = ["person", "car", "van", "gate"];
  const times = ["00:12", "00:31", "00:42", "00:58"];
  return (
    <Svg label="A video is scanned and each moment is described and indexed; a question finds the matching moment; the agent answers and calls a service.">
      <rect className="bx" x="16" y="24" width="208" height="84" rx="8" />
      {frames.map((i) => {
        const x = 26 + i * 48;
        return (
          <g key={i}>
            <rect className="frame" x={x} y="34" width="42" height="52" rx="3" />
            {i === 0 && <><circle className="ink-f" cx={x + 21} cy="52" r="5" /><path className="ln" d={`M${x + 21} 57v14`} /></>}
            {i === 1 && <rect className="ink-f" x={x + 8} y="58" width="26" height="12" rx="3" />}
            {i === 2 && <rect className="ink-f" x={x + 6} y="52" width="30" height="18" rx="3" />}
            {i === 3 && <path className="ln" d={`M${x + 8} 78V48h26v30`} />}
            <text x={x + 21} y="100" textAnchor="middle" className="small">{times[i]}</text>
            <text x={x + 21} y="128" textAnchor="middle" className="ph1 t-acc" style={v({ "--dl": `${i * 0.6}s` })}>{tags[i]}</text>
          </g>
        );
      })}
      <rect className="acc scan1" x="26" y="30" width="3" height="60" rx="1.5" style={v({ "--sx": "186px" })} />
      <text x="16" y="160" className="ph1">indexed: what, and when</text>

      <g className="ph2">
        <rect className="bx" x="262" y="24" width="202" height="34" rx="17" />
        <text className="t-ink" x="278" y="45">When did the van leave?</text>
        <rect className="none acc-s thick" x="122" y="34" width="42" height="52" rx="3" />
      </g>
      <path className="ln d2" pathLength={1} d="M262 41C214 41 200 20 164 40" />

      <g className="ph3">
        <rect className="bx acc-s" x="262" y="84" width="202" height="62" rx="10" />
        <text className="t-ink" x="278" y="108">At 00:42, through the gate.</text>
        <text x="278" y="130">+ calls an external service</text>
      </g>
      <path className="ln acc-s d3" pathLength={1} d="M164 70C210 70 226 110 262 112" />
    </Svg>
  );
}

function Anpr() {
  return (
    <Svg label="A car drives past a camera. It is detected, tracked with an ID, and its plate is read.">
      <path className="ln" d="M16 176H464" />
      <path className="ln faint dash" d="M16 196H464" />
      <rect className="bx" x="420" y="128" width="40" height="22" rx="4" />
      <path className="ln" d="M440 150v26" />
      <text x="420" y="122" className="small">camera</text>

      <g className="ph2">
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
          <circle key={i} className="acc" cx={60 + i * 26} cy="184" r="1.8" />
        ))}
      </g>

      <g className="drive" style={v({ "--fx": "-20px", "--tx": "250px" })}>
        <path className="bx" d="M40 160v-22q0-8 8-8h12l14-16h40l16 16h10q8 0 8 8v22z" />
        <circle className="bx" cx="66" cy="162" r="10" />
        <circle className="bx" cx="120" cy="162" r="10" />
        <rect className="plate" x="78" y="144" width="30" height="10" rx="2" />
        <g className="ph1">
          <rect className="none acc-s thick" x="32" y="104" width="124" height="72" rx="4" />
          <text className="t-acc" x="34" y="98">car</text>
        </g>
        <text className="t-acc ph2" x="112" y="98">ID 14</text>
      </g>

      <g className="ph3">
        <rect className="bx acc-s" x="16" y="20" width="168" height="74" rx="10" />
        <text x="30" y="40" className="small">plate read</text>
        <text className="t-ink big" x="30" y="64">GA 12-3456</text>
        <text x="30" y="84" className="small">time · camera stored</text>
      </g>
    </Svg>
  );
}

function Face() {
  return (
    <Svg h={222} label="A selfie is matched to the photo on record, checked for a live person, and the national ID card is read with OCR.">
      <rect className="bx" x="24" y="14" width="92" height="176" rx="14" />
      <circle className="ln" cx="70" cy="92" r="26" />
      <ellipse className="ink-f blink2" cx="61" cy="86" rx="3" ry="3.4" />
      <ellipse className="ink-f blink2" cx="79" cy="86" rx="3" ry="3.4" />
      <path className="ln" d="M60 102q10 7 20 0" />
      <rect className="none acc-s thick ph1" x="40" y="60" width="60" height="64" rx="4" />
      <text className="t-acc ph2" x="70" y="212" textAnchor="middle">live person</text>

      <rect className="bx" x="156" y="40" width="100" height="112" rx="8" />
      <circle className="ln" cx="206" cy="86" r="22" />
      <path className="ln" d="M184 134q22 -22 44 0" />
      <text x="206" y="170" textAnchor="middle" className="small">on record</text>
      <path className="ln acc-s d1" pathLength={1} d="M116 92H156" />
      <text className="t-acc ph1" x="136" y="84" textAnchor="middle">match</text>

      <g className="ph3">
        <rect className="bx" x="294" y="56" width="170" height="104" rx="8" />
        <rect className="frame" x="306" y="70" width="42" height="52" rx="3" />
        <path className="ln faint" d="M360 78h90M360 94h70M360 110h84M306 140h144" />
        <text className="t-acc" x="294" y="182">NID read</text>
        <Check x={354} y={176} />
      </g>
      <rect className="acc scan3" x="294" y="56" width="3" height="104" rx="1.5" style={v({ "--sx": "167px" })} />
    </Svg>
  );
}

function Segment() {
  const frames = [16, 172, 328];
  return (
    <Svg h={222} label="An object is masked in each video frame, removed, and the background filled in. Segmentation becomes 1.54 times faster and inpainting 3.65 times faster.">
      {frames.map((x, k) => {
        const cx = x + 40 + k * 26;
        return (
          <g key={x}>
            <rect className="bx" x={x} y="14" width="136" height="88" rx="6" />
            <path className="ln faint" d={`M${x} 74q34 -22 68 -6t68 -4`} />
            <path className="ln faint" d={`M${x + 96} 74v-26M${x + 96} 48l-9 12M${x + 96} 52l9 10`} />
            <g className="gone2">
              <circle className="ink-f" cx={cx} cy="58" r="10" />
            </g>
            <circle className="acc mask1" cx={cx} cy="58" r="15" style={v({ "--dl": `${k * 0.5}s` })} />
            <rect className="none acc-s dash only2" x={cx - 15} y="43" width="30" height="30" rx="4" />
          </g>
        );
      })}

      <g className="ph3">
        <text x="16" y="146" className="t-ink">segment</text>
        <rect className="soft" x="92" y="136" width="240" height="7" rx="3.5" />
        <text x="16" y="194" className="t-ink">inpaint</text>
        <rect className="soft" x="92" y="184" width="240" height="7" rx="3.5" />
        <text x="344" y="160" className="t-acc">1.54× faster</text>
        <text x="344" y="208" className="t-acc">3.65× faster</text>
        <text x="92" y="128" className="small">before</text>
      </g>
      <rect className="acc grow3" x="92" y="150" width="156" height="7" rx="3.5" />
      <rect className="acc grow3" x="92" y="198" width="66" height="7" rx="3.5" />
    </Svg>
  );
}

function Pipeline() {
  const boxes: [string, number, number][] = [["PyTorch", 16, 92], ["ONNX", 136, 80], ["TensorRT", 244, 100], ["Triton", 372, 92]];
  return (
    <Svg label="A PyTorch model is exported to ONNX, built into an FP16 TensorRT engine and benchmarked, then served by Triton to many camera streams.">
      {boxes.map(([name, x, w]) => (
        <g key={name}>
          <rect className="bx" x={x} y="70" width={w} height="46" rx="8" />
          <text className="t-ink" x={x + w / 2} y={name === "TensorRT" ? 90 : 97} textAnchor="middle">{name}</text>
        </g>
      ))}
      <text x="294" y="106" textAnchor="middle" className="small">FP16</text>
      <path className="ln" d="M108 93H136M216 93H244M344 93H372" />
      <path className="ln acc-s thick d1" pathLength={1} d="M108 93H136" />
      <text className="t-acc ph1" x="122" y="60" textAnchor="middle">export</text>

      <rect className="none acc-s thick ph2" x="244" y="70" width="100" height="46" rx="8" />
      <g className="ph2">
        <text x="250" y="146" className="small">benchmark</text>
        <rect className="soft" x="250" y="154" width="88" height="6" rx="3" />
        <rect className="acc" x="250" y="166" width="40" height="6" rx="3" />
      </g>

      <rect className="none acc-s thick ph3" x="372" y="70" width="92" height="46" rx="8" />
      <path className="ln acc-s d3" pathLength={1} d="M392 180V116M418 180V116M444 180V116" />
      <text className="ph3 small" x="418" y="198" textAnchor="middle">live streams</text>

      <circle className="acc drive" cx="30" cy="40" r="6" style={v({ "--fx": "0px", "--tx": "388px" })} />
      <path className="ln faint dash" d="M30 40H418" />
    </Svg>
  );
}

function Lora() {
  const grid = [];
  for (let i = 1; i < 6; i++) grid.push(`M${16 + i * 28} 30v130`);
  for (let j = 1; j < 5; j++) grid.push(`M16 ${30 + j * 26}h170`);
  return (
    <Svg label="Frozen base weights with small LoRA adapters; the base is loaded in 4-bit to fit one GPU; base and fine-tuned models are compared.">
      <rect className="frame" x="16" y="30" width="170" height="130" rx="8" />
      <path className="ln faint" d={grid.join("")} />
      <rect className="bx" x="26" y="40" width="96" height="40" rx="6" />
      <text className="t-ink" x="36" y="57">base weights</text>
      <text x="36" y="72" className="small">frozen</text>
      <g className="ph2">
        <rect className="bx acc-s" x="98" y="112" width="78" height="38" rx="6" />
        <text className="t-acc big" x="137" y="137" textAnchor="middle">4-bit</text>
        <text x="16" y="184">fits on one GPU</text>
      </g>

      <g className="ph1">
        <text x="198" y="100" className="t-ink">+</text>
        <rect className="acc" x="216" y="30" width="14" height="130" rx="3" />
        <text x="238" y="104" className="t-ink">×</text>
        <rect className="acc" x="252" y="94" width="96" height="14" rx="3" />
        <text className="t-acc" x="216" y="184">LoRA adapters</text>
      </g>

      <g className="ph3">
        <rect className="bx" x="364" y="30" width="100" height="130" rx="8" />
        <text className="t-ink" x="376" y="52">held-out set</text>
        <text x="376" y="74">base</text>
        <text x="376" y="92" className="t-acc">fine-tuned</text>
        <path className="ln faint" d="M376 106h76" />
        <text x="376" y="126">FP16 · 4-bit</text>
        <text x="376" y="144" className="small">latency, memory</text>
      </g>
    </Svg>
  );
}

const map: Record<DiagramName, () => ReactNode> = {
  rag: Rag,
  hybrid: Hybrid,
  agent: Agent,
  vlm: Vlm,
  anpr: Anpr,
  face: Face,
  segment: Segment,
  pipeline: Pipeline,
  lora: Lora,
};

export default function Diagram({ name }: { name: DiagramName }) {
  const D = map[name];
  return <D />;
}
