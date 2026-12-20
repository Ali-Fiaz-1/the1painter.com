"use client";
import { useEffect, useRef, useState } from "react";
import { registerGsap } from "@/lib/gsap";

// Generic colour names on purpose (no paint-brand trademarks).
const SWATCHES = [
  { name: "Plum", hex: "#6b20c9" },
  { name: "Magenta", hex: "#e91e73" },
  { name: "Lagoon", hex: "#00afa5" },
  { name: "Marigold", hex: "#f2a900" },
  { name: "Sage", hex: "#7a9a73" },
  { name: "Ink", hex: "#1b0b3a" },
];

const VERT = `attribute vec2 p; varying vec2 v; void main(){ v = p*0.5+0.5; gl_Position = vec4(p,0.,1.); }`;
// Colours only the WALL: skin and warm clothing (saturated warm hues), hair and
// shadows (dark) and the window blinds on the left are masked out per pixel.
const FRAG = `precision mediump float;
uniform sampler2D t; uniform vec3 col; uniform float amt; varying vec2 v;
vec3 hsv(vec3 c){ vec4 K=vec4(0.,-1./3.,2./3.,-1.); vec4 p=mix(vec4(c.bg,K.wz),vec4(c.gb,K.xy),step(c.b,c.g));
  vec4 q=mix(vec4(p.xyw,c.r),vec4(c.r,p.yzx),step(p.x,c.r)); float d=q.x-min(q.w,q.y);
  return vec3(abs(q.z+(q.w-q.y)/(6.*d+1e-10)), d/(q.x+1e-10), q.x); }
void main(){
  vec2 uv = vec2(v.x, 1.-v.y);
  vec3 h = hsv(texture2D(t, uv).rgb);
  float warm = clamp((1.-smoothstep(.07,.14,h.x)) + smoothstep(.92,.97,h.x), 0., 1.);
  float skin = warm * smoothstep(.24,.34,h.y);
  float dark = 1. - smoothstep(.26,.46,h.z);
  float side = smoothstep(.27,.34,uv.x);
  float m = (1.-skin)*(1.-dark)*side*amt;
  gl_FragColor = vec4(col*m, m);
}`;

function hexToRgb(hex: string): [number, number, number] {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

/**
 * The real wall-painting video stays untouched. A transparent WebGL layer on top
 * paints the chosen colour only where the frame is wall, blended with
 * mix-blend-mode: color so the wall keeps its real texture and light.
 */
export default function ColourTry() {
  const video = useRef<HTMLVideoElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const state = useRef({ col: hexToRgb(SWATCHES[0].hex), amt: 0 });
  const [active, setActive] = useState(0);
  const [webgl, setWebgl] = useState(true);

  useEffect(() => {
    const cv = canvas.current!;
    const vd = video.current!;
    const gl = cv.getContext("webgl", { premultipliedAlpha: true, alpha: true });
    if (!gl) {
      setWebgl(false);
      return;
    }
    const sh = (type: number, src: string) => {
      const o = gl.createShader(type)!;
      gl.shaderSource(o, src);
      gl.compileShader(o);
      return o;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      setWebgl(false);
      return;
    }
    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    const uCol = gl.getUniformLocation(prog, "col");
    const uAmt = gl.getUniformLocation(prog, "amt");

    let raf = 0;
    let visible = false;
    const draw = () => {
      raf = 0;
      if (!visible || vd.readyState < 2) return;
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, vd);
      gl.uniform3f(uCol, ...state.current.col);
      gl.uniform1f(uAmt, state.current.amt);
      gl.viewport(0, 0, cv.width, cv.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      raf = requestAnimationFrame(draw);
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      // Download and play the clip only while the section is on screen
      if (visible) vd.play().catch(() => {});
      else vd.pause();
      if (visible && !raf) raf = requestAnimationFrame(draw);
    });
    io.observe(cv);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  const pick = (i: number) => {
    setActive(i);
    const { gsap } = registerGsap();
    const to = hexToRgb(SWATCHES[i].hex);
    const s = state.current;
    gsap.to(s.col, { 0: to[0], 1: to[1], 2: to[2], duration: 0.8, ease: "power2.out" });
    gsap.to(s, { amt: 0.85, duration: 0.8, ease: "power2.out" });
  };

  return (
    <section data-tone="purple" className="relative py-28 md:py-40">
      <div className="mx-auto grid max-w-[1500px] items-center gap-14 px-5 md:px-10 lg:grid-cols-[1fr_1.3fr]">
        <div>
          <p data-reveal className="eyebrow">Try a colour</p>
          <h2 data-reveal className="font-display mt-5 text-[clamp(2.4rem,5vw,4.6rem)] font-semibold leading-[1.02]">
            See the wall before the brush touches it.
          </h2>
          <p data-reveal className="mt-6 max-w-md text-lg text-cream/80">
            Pick a colour and watch the room change. A preview only. Your matched professional will help you finalize
            colour and finish.
          </p>
          <div data-reveal className="mt-10 flex flex-wrap gap-4" role="radiogroup" aria-label="Wall colour">
            {SWATCHES.map((s, i) => (
              <button
                key={s.name}
                type="button"
                role="radio"
                aria-checked={active === i}
                aria-label={s.name}
                onClick={() => pick(i)}
                className={`group relative h-16 w-16 rounded-2xl border-2 transition-transform duration-300 hover:scale-110 ${
                  active === i ? "scale-110 border-white" : "border-white/30"
                }`}
                style={{ background: s.hex }}
              >
                <span className="pointer-events-none absolute -bottom-7 left-1/2 -translate-x-1/2 text-[0.65rem] font-bold uppercase tracking-widest opacity-0 transition-opacity group-hover:opacity-100">
                  {s.name}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div data-reveal className="relative aspect-[16/11] overflow-hidden rounded-3xl shadow-2xl ring-1 ring-white/15">
          <video
            className="absolute inset-0 h-full w-full object-cover"
            ref={video}
            poster="/media/room-poster.jpg"
            muted
            loop
            playsInline
            preload="none"
          >
            <source src="/media/room-sm.mp4" media="(max-width: 767px)" type="video/mp4" />
            <source src="/media/room-hd.mp4" type="video/mp4" />
          </video>
          {webgl && (
            <canvas
              ref={canvas}
              width={640}
              height={360}
              aria-hidden
              className="pointer-events-none absolute inset-0 h-full w-full object-cover mix-blend-color"
            />
          )}
        </div>
      </div>
    </section>
  );
}
