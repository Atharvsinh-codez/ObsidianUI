const vertexSource = `
attribute vec2 position;
varying vec2 uv;
void main() {
  uv = position * 0.5 + 0.5;
  gl_Position = vec4(position, 0.0, 1.0);
}`;

/* uv.y runs from the bottom up. Each layer is a soft-edged fill whose surface sits at its own level. */
const fragmentSource = `
precision highp float;
varying vec2 uv;
uniform float time;
uniform float aspect;
uniform vec2 rise;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }

float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}

float layer(float level, float softness, float height) {
  return smoothstep(level + softness, level - softness, height);
}

void main() {
  vec2 p = vec2(uv.x * aspect, uv.y);
  float drift = noise(vec2(p.x * 0.55 - time * 0.35, time * 0.3)) - 0.5;
  float ripple = noise(vec2(p.x * 1.2 + time * 0.5, p.y * 0.8 - time * 0.45)) - 0.5;

  float mist = layer(mix(-0.7, 1.75, rise.x) + drift * 0.5, 0.42, uv.y);
  float sky = layer(mix(-0.6, 0.86, rise.y) + drift * 0.3 + ripple * 0.35, 0.3, uv.y);

  vec3 color = vec3(0.95, 0.98, 1.0);
  color = mix(color, vec3(0.58, 0.81, 1.0), sky);

  gl_FragColor = vec4(color * mist, mist);
}`;

const RISE_SECONDS = 1.3;
const DRAIN_SECONDS = 0.75;
/** How far into the rise each layer starts, front to back. */
const LAYER_STARTS = [0, 0.2];
const LAYER_SPAN = 1 - LAYER_STARTS[1];

const easeOut = (t: number) => 1 - (1 - t) ** 2.4;

export type Liquid = { setActive: (active: boolean) => void; destroy: () => void };

/** Draws the liquid into `host`. Returns null when WebGL is unavailable. Frames only run while something is visible. */
export function createLiquid(host: HTMLElement, reduceMotion: boolean): Liquid | null {
  const canvas = document.createElement("canvas");
  const gl = canvas.getContext("webgl", { alpha: true, antialias: false, depth: false });
  if (!gl) return null;

  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, vertexSource], [gl.FRAGMENT_SHADER, fragmentSource]] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, "position");
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

  const uniforms = {
    time: gl.getUniformLocation(program, "time"),
    aspect: gl.getUniformLocation(program, "aspect"),
    rise: gl.getUniformLocation(program, "rise"),
  };
  host.append(canvas);

  let active = false;
  let progress = 0;
  let time = 0;
  let last = 0;
  let frame = 0;

  const resize = () => {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.round(host.clientWidth * ratio));
    canvas.height = Math.max(1, Math.round(host.clientHeight * ratio));
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform1f(uniforms.aspect, canvas.width / canvas.height);
  };

  const draw = () => {
    const [mist, sky] = LAYER_STARTS.map(start => easeOut(Math.min(1, Math.max(0, (progress - start) / LAYER_SPAN))));
    gl.uniform1f(uniforms.time, time);
    gl.uniform2f(uniforms.rise, mist, sky);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  const tick = (now: number) => {
    const delta = Math.min((now - last) / 1000, 0.05);
    last = now;
    time += delta;
    progress = Math.min(1, Math.max(0, progress + (active ? delta / RISE_SECONDS : -delta / DRAIN_SECONDS)));
    draw();
    frame = active || progress > 0 ? requestAnimationFrame(tick) : 0;
  };

  return {
    setActive(next) {
      active = next;
      if (next) resize();
      if (reduceMotion) {
        progress = next ? 1 : 0;
        draw();
      } else if (!frame) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    },
    destroy() {
      cancelAnimationFrame(frame);
      canvas.remove();
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    },
  };
}
