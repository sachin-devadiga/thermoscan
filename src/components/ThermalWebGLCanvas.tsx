"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

const VERTEX_SHADER = `
  attribute vec2 a_position;
  varying vec2 v_uv;
  void main() {
    v_uv = a_position * 0.5 + 0.5;
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision mediump float;
  varying vec2 v_uv;
  uniform float u_time;
  uniform vec2 u_resolution;
  uniform vec2 u_mouse;
  uniform float u_mouseIntensity;
  uniform float u_scroll;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 2.02;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 aspect = vec2(u_resolution.x / max(u_resolution.y, 1.0), 1.0);
    vec2 uv = v_uv * aspect;
    vec2 mouse = u_mouse * aspect;

    float dist = distance(uv, mouse);
    float ripple = exp(-dist * 3.4) * u_mouseIntensity;
    vec2 warpDir = normalize(uv - mouse + vec2(0.0001));
    vec2 warpedUv = uv + warpDir * ripple * 0.12;

    float t = u_time * 0.22 + u_scroll * 1.6;
    float q = fbm(warpedUv * 1.45 + vec2(t * 0.6, -t * 0.4));
    float r = fbm(warpedUv * 2.1 + q * 1.35 + vec2(-t * 0.45, t * 0.55));
    float field = fbm(warpedUv * 1.8 + r * 1.15);

    // ThermoScan brand spectrum: obsidian -> deep navy -> cyan-blue -> amber/orange
    vec3 obsidian = vec3(0.024, 0.051, 0.094);
    vec3 navy = vec3(0.078, 0.169, 0.271);
    vec3 cyanBlue = vec3(0.055, 0.46, 0.78);
    vec3 orange = vec3(0.957, 0.482, 0.208);
    vec3 amber = vec3(0.961, 0.620, 0.043);

    vec3 col = mix(obsidian, navy, smoothstep(0.18, 0.58, field));
    col = mix(col, cyanBlue * 0.65, smoothstep(0.46, 0.76, q) * 0.55);

    float heatSpot = smoothstep(0.60, 0.92, r + ripple * 0.48);
    col = mix(col, orange * 0.85, heatSpot * 0.62);
    col += amber * smoothstep(0.80, 1.05, r + ripple * 0.6) * 0.35;

    // Subtle 3D thermal contour lines
    float contour = abs(fract(field * 10.0 - u_time * 0.15) - 0.5);
    float line = 1.0 - smoothstep(0.0, 0.045, contour);
    col += mix(cyanBlue, orange, heatSpot) * line * (0.09 + ripple * 0.18);

    // Vignette so typography stays razor sharp
    float vig = smoothstep(1.35, 0.25, length(v_uv - 0.5));
    col *= mix(0.62, 1.0, vig);

    gl_FragColor = vec4(col, 1.0);
  }
`;

interface Particle {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  size: number;
  warm: boolean;
}

function createShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export default function ThermalWebGLCanvas() {
  const glCanvasRef = useRef<HTMLCanvasElement>(null);
  const particleCanvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;

    const glCanvas = glCanvasRef.current;
    const pCanvas = particleCanvasRef.current;
    if (!glCanvas || !pCanvas) return;

    const pointer = {
      x: 0.65,
      y: 0.45,
      targetX: 0.65,
      targetY: 0.45,
      intensity: 0.25,
      targetIntensity: 0.25,
    };

    let scrollProgress = 0;
    let rafId = 0;
    const startTime = performance.now();

    const handlePointerMove = (event: MouseEvent) => {
      const rect = glCanvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = (event.clientX - rect.left) / rect.width;
      const ny = 1 - (event.clientY - rect.top) / rect.height;
      pointer.targetX = Math.min(1, Math.max(0, nx));
      pointer.targetY = Math.min(1, Math.max(0, ny));
      pointer.targetIntensity = 1;
    };

    const handlePointerLeave = () => {
      pointer.targetIntensity = 0.25;
    };

    const handleScroll = () => {
      scrollProgress = Math.min(1.5, window.scrollY / Math.max(window.innerHeight, 1));
    };

    window.addEventListener("mousemove", handlePointerMove, { passive: true });
    window.addEventListener("mouseleave", handlePointerLeave, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });

    // 1. Setup WebGL fluid thermal shader
    let gl: WebGLRenderingContext | null = null;
    let program: WebGLProgram | null = null;
    let uTime: WebGLUniformLocation | null = null;
    let uRes: WebGLUniformLocation | null = null;
    let uMouse: WebGLUniformLocation | null = null;
    let uMouseIntensity: WebGLUniformLocation | null = null;
    let uScroll: WebGLUniformLocation | null = null;

    try {
      gl = glCanvas.getContext("webgl", {
        alpha: false,
        antialias: false,
        powerPreference: "high-performance",
      });
      if (gl) {
        const vs = createShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
        const fs = createShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
        if (vs && fs) {
          program = gl.createProgram();
          if (program) {
            gl.attachShader(program, vs);
            gl.attachShader(program, fs);
            gl.linkProgram(program);
            if (gl.getProgramParameter(program, gl.LINK_STATUS)) {
              gl.useProgram(program);
              const buffer = gl.createBuffer();
              gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
              gl.bufferData(
                gl.ARRAY_BUFFER,
                new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
                gl.STATIC_DRAW
              );
              const posLoc = gl.getAttribLocation(program, "a_position");
              gl.enableVertexAttribArray(posLoc);
              gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

              uTime = gl.getUniformLocation(program, "u_time");
              uRes = gl.getUniformLocation(program, "u_resolution");
              uMouse = gl.getUniformLocation(program, "u_mouse");
              uMouseIntensity = gl.getUniformLocation(program, "u_mouseIntensity");
              uScroll = gl.getUniformLocation(program, "u_scroll");
            } else {
              program = null;
            }
          }
        }
      }
    } catch {
      gl = null;
      program = null;
    }

    // 2. Setup 3D-projected particle & thermal wireframe layer
    const ctx2d = pCanvas.getContext("2d");
    const particles: Particle[] = Array.from({ length: 48 }, (_, index) => ({
      x: (Math.sin(index * 19.7) * 0.5 + 0.5) * 2 - 1,
      y: (Math.cos(index * 7.3) * 0.5 + 0.5) * 2 - 1,
      z: (index / 48) * 1.4 + 0.3,
      vx: ((index % 5) - 2) * 0.0007,
      vy: (((index + 2) % 5) - 2) * 0.0007,
      size: (index % 3) + 1.4,
      warm: index % 3 !== 0,
    }));

    const resize = () => {
      const parent = glCanvas.parentElement;
      const width = parent?.clientWidth || window.innerWidth;
      const height = parent?.clientHeight || window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);

      glCanvas.width = Math.max(1, Math.floor(width * Math.min(dpr, 1.25)));
      glCanvas.height = Math.max(1, Math.floor(height * Math.min(dpr, 1.25)));
      pCanvas.width = Math.max(1, Math.floor(width * dpr));
      pCanvas.height = Math.max(1, Math.floor(height * dpr));

      if (gl) {
        gl.viewport(0, 0, glCanvas.width, glCanvas.height);
      }
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });

    const render = (now: number) => {
      const elapsed = (now - startTime) * 0.001;

      pointer.x += (pointer.targetX - pointer.x) * 0.075;
      pointer.y += (pointer.targetY - pointer.y) * 0.075;
      pointer.intensity += (pointer.targetIntensity - pointer.intensity) * 0.05;
      pointer.targetIntensity = Math.max(0.25, pointer.targetIntensity * 0.985);

      if (gl && program) {
        gl.uniform1f(uTime, elapsed);
        gl.uniform2f(uRes, glCanvas.width, glCanvas.height);
        gl.uniform2f(uMouse, pointer.x, pointer.y);
        gl.uniform1f(uMouseIntensity, pointer.intensity);
        gl.uniform1f(uScroll, scrollProgress);
        gl.drawArrays(gl.TRIANGLES, 0, 6);
      }

      if (ctx2d) {
        const w = pCanvas.width;
        const h = pCanvas.height;
        ctx2d.clearRect(0, 0, w, h);

        const camOffsetX = (pointer.x - 0.5) * 0.28;
        const camOffsetY = (0.5 - pointer.y) * 0.24 - scrollProgress * 0.22;

        const projected: Array<{ sx: number; sy: number; z: number; warm: boolean; size: number }> = [];

        for (const p of particles) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x > 1.15) p.x = -1.15;
          if (p.x < -1.15) p.x = 1.15;
          if (p.y > 1.15) p.y = -1.15;
          if (p.y < -1.15) p.y = 1.15;

          const perspective = 1.25 / (p.z + 0.45);
          const sx = (0.5 + (p.x - camOffsetX * (1.8 - p.z)) * 0.45 * perspective) * w;
          const sy = (0.5 + (p.y - camOffsetY * (1.8 - p.z)) * 0.45 * perspective) * h;
          projected.push({ sx, sy, z: p.z, warm: p.warm, size: p.size * perspective });
        }

        // Draw subtle 3D mesh connections near each other
        const maxDist = Math.min(w, h) * 0.2;
        for (let i = 0; i < projected.length; i++) {
          const a = projected[i];
          for (let j = i + 1; j < projected.length; j++) {
            const b = projected[j];
            const dx = a.sx - b.sx;
            const dy = a.sy - b.sy;
            const d = Math.hypot(dx, dy);
            if (d < maxDist) {
              const alpha = (1 - d / maxDist) * 0.16;
              ctx2d.strokeStyle = a.warm && b.warm
                ? `rgba(244, 123, 53, ${alpha})`
                : `rgba(14, 165, 233, ${alpha})`;
              ctx2d.lineWidth = 1;
              ctx2d.beginPath();
              ctx2d.moveTo(a.sx, a.sy);
              ctx2d.lineTo(b.sx, b.sy);
              ctx2d.stroke();
            }
          }
        }

        // Draw glowing 3D thermal nodes
        for (const p of projected) {
          ctx2d.fillStyle = p.warm
            ? "rgba(244, 123, 53, 0.72)"
            : "rgba(14, 165, 233, 0.65)";
          ctx2d.beginPath();
          ctx2d.arc(p.sx, p.sy, Math.max(1.2, p.size * 1.4), 0, Math.PI * 2);
          ctx2d.fill();
        }
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", handlePointerMove);
      window.removeEventListener("mouseleave", handlePointerLeave);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", resize);
    };
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(90%_90%_at_72%_28%,rgba(14,165,233,0.14),rgba(244,123,53,0.12),rgba(6,13,23,0.98))]"
      />
    );
  }

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <canvas
        ref={glCanvasRef}
        className="absolute inset-0 h-full w-full opacity-95"
      />
      <canvas
        ref={particleCanvasRef}
        className="absolute inset-0 h-full w-full opacity-80"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-midnight/35 via-transparent to-midnight/85" />
    </div>
  );
}
