"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { Pause, Play, RotateCcw } from "lucide-react";
import {
  ArchNode,
  ArchNodeKind,
  PROJECT_ARCHITECTURES,
} from "@/data/project-architectures";
import { cn } from "@/lib/utils";

type BlueprintTheme = "cyan" | "crimson" | "emerald";

const THEMES: Record<
  BlueprintTheme,
  {
    name: string;
    bg: number;
    grid: number;
    gridCenter: number;
    edge: number;
    packet: number;
    badge: string;
    dot: string;
  }
> = {
  cyan: {
    name: "Blueprint",
    bg: 0x040914,
    grid: 0x0f2a44,
    gridCenter: 0x1d4ed8,
    edge: 0x38bdf8,
    packet: 0x7dd3fc,
    badge: "#38bdf8",
    dot: "bg-sky-400",
  },
  crimson: {
    name: "Obsidian",
    bg: 0x070609,
    grid: 0x261116,
    gridCenter: 0xdc2626,
    edge: 0xf87171,
    packet: 0xfca5a5,
    badge: "#f87171",
    dot: "bg-red-500",
  },
  emerald: {
    name: "Matrix",
    bg: 0x030c0a,
    grid: 0x0d2b22,
    gridCenter: 0x10b981,
    edge: 0x34d399,
    packet: 0x6ee7b7,
    badge: "#34d399",
    dot: "bg-emerald-400",
  },
};

const KIND_COLOR: Record<ArchNodeKind, number> = {
  client: 0x38bdf8,
  gateway: 0xa78bfa,
  engine: 0xfbbf24,
  ai: 0xf43f5e,
  security: 0x22d3ee,
  data: 0x34d399,
  queue: 0xfb923c,
};

const KIND_LABEL: Record<ArchNodeKind, string> = {
  client: "Client Layer",
  gateway: "Gateway / Edge",
  engine: "Core Engine",
  ai: "AI / ML Core",
  security: "Security / Guard",
  data: "Data / Storage",
  queue: "Queue / Stream",
};

const LAYER_NAME = ["CLIENT", "EDGE / AUTH", "CORE / AI", "STORAGE / DATA"];

function createNodeGeometry(kind: ArchNodeKind): THREE.BufferGeometry {
  switch (kind) {
    case "client":
      return new THREE.BoxGeometry(2.1, 0.42, 1.35);
    case "gateway":
      return new THREE.CylinderGeometry(0.95, 0.95, 0.85, 6);
    case "ai":
      return new THREE.IcosahedronGeometry(0.92, 0);
    case "security":
      return new THREE.OctahedronGeometry(0.92, 0);
    case "data":
      return new THREE.CylinderGeometry(0.76, 0.76, 1.35, 16);
    case "queue":
      return new THREE.TorusGeometry(0.72, 0.24, 10, 20);
    default:
      return new THREE.BoxGeometry(1.45, 1.15, 1.45);
  }
}

export default function Project3DArchitecture({
  projectId,
}: {
  projectId: string;
}) {
  const arch = PROJECT_ARCHITECTURES[projectId];
  const containerRef = useRef<HTMLDivElement>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const autoRotateRef = useRef(true);
  const selectedIdRef = useRef<string | null>(arch?.nodes[0]?.id ?? null);
  const nodeVisualsRef = useRef<
    Map<string, { wireMat: THREE.LineBasicMaterial; shellMat: THREE.MeshBasicMaterial }>
  >(new Map());
  const edgeVisualsRef = useRef<
    { from: string; to: string; mat: THREE.LineBasicMaterial }[]
  >([]);
  const labelElsRef = useRef<Map<string, HTMLButtonElement>>(new Map());

  const [theme, setTheme] = useState<BlueprintTheme>("cyan");
  const [autoRotate, setAutoRotate] = useState(true);
  const [selectedNode, setSelectedNode] = useState<ArchNode | null>(
    arch?.nodes[0] ?? null
  );
  const [webglError, setWebglError] = useState<string | null>(null);

  useEffect(() => {
    setSelectedNode(arch?.nodes[0] ?? null);
  }, [projectId, arch]);

  useEffect(() => {
    autoRotateRef.current = autoRotate;
    if (controlsRef.current) {
      controlsRef.current.autoRotate = autoRotate;
    }
  }, [autoRotate]);

  useEffect(() => {
    selectedIdRef.current = selectedNode?.id ?? null;
    const palette = THEMES[theme];
    nodeVisualsRef.current.forEach(({ wireMat, shellMat }, id) => {
      const isActive = id === selectedNode?.id;
      wireMat.opacity = isActive ? 1 : 0.78;
      shellMat.opacity = isActive ? 0.24 : 0.08;
    });
    edgeVisualsRef.current.forEach(({ from, to, mat }) => {
      const isActive =
        Boolean(selectedNode) &&
        (from === selectedNode?.id || to === selectedNode?.id);
      mat.color.setHex(isActive ? 0xffffff : palette.edge);
      mat.opacity = isActive ? 0.95 : 0.38;
    });
  }, [selectedNode, theme]);

  // Compute deterministic 3D coordinates grouped by architectural layer
  const positions = useMemo(() => {
    const map = new Map<string, THREE.Vector3>();
    if (!arch) return map;
    const byLayer: Record<number, ArchNode[]> = { 0: [], 1: [], 2: [], 3: [] };
    for (const n of arch.nodes) {
      byLayer[n.layer].push(n);
    }
    const layerY = [3.6, 1.2, -1.1, -3.4];
    for (const layerIdx of [0, 1, 2, 3]) {
      const list = byLayer[layerIdx];
      const spacing = Math.min(4.1, 10.5 / Math.max(list.length, 1));
      const startX = -((list.length - 1) * spacing) / 2;
      list.forEach((node, i) => {
        const zOffset = (i % 2 === 0 ? -0.55 : 0.55) * (list.length > 1 ? 1 : 0);
        map.set(
          node.id,
          new THREE.Vector3(startX + i * spacing, layerY[layerIdx], zOffset)
        );
      });
    }
    return map;
  }, [arch]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || !arch) return;
    setWebglError(null);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    } catch {
      setWebglError("WebGL context unavailable in this browser.");
      return;
    }

    const palette = THEMES[theme];
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(el.clientWidth || 800, el.clientHeight || 500);
    renderer.setClearColor(palette.bg, 1);
    el.innerHTML = "";
    el.appendChild(renderer.domElement);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglError("WebGL context lost — switch tab or reload.");
    };
    renderer.domElement.addEventListener("webglcontextlost", onContextLost);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(palette.bg, 0.022);

    const camera = new THREE.PerspectiveCamera(
      44,
      (el.clientWidth || 800) / (el.clientHeight || 500),
      0.1,
      120
    );
    camera.position.set(11.5, 5.8, 12.8);
    cameraRef.current = camera;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.autoRotate = autoRotateRef.current;
    controls.autoRotateSpeed = 0.7;
    controls.minDistance = 6;
    controls.maxDistance = 30;
    controls.target.set(0, 0.1, 0);
    controlsRef.current = controls;

    // Subtle CAD floor grid + vertical layer frames
    const grid = new THREE.GridHelper(26, 26, palette.gridCenter, palette.grid);
    grid.position.y = -4.9;
    scene.add(grid);

    const disposables: { dispose: () => void }[] = [];
    const layerY = [3.6, 1.2, -1.1, -3.4];
    layerY.forEach((y) => {
      const planeGeo = new THREE.PlaneGeometry(13.2, 4.4);
      const planeEdges = new THREE.EdgesGeometry(planeGeo);
      const lineMat = new THREE.LineBasicMaterial({
        color: palette.gridCenter,
        transparent: true,
        opacity: 0.22,
      });
      const frame = new THREE.LineSegments(planeEdges, lineMat);
      frame.rotation.x = -Math.PI / 2;
      frame.position.y = y - 0.65;
      scene.add(frame);
      disposables.push(planeGeo, planeEdges, lineMat);
    });

    // Wireframe Nodes
    nodeVisualsRef.current.clear();
    edgeVisualsRef.current = [];
    const spinMeshes: { mesh: THREE.Object3D; speed: number; kind: ArchNodeKind }[] = [];
    arch.nodes.forEach((node) => {
      const pos = positions.get(node.id);
      if (!pos) return;
      const color = KIND_COLOR[node.kind];
      const group = new THREE.Group();
      group.position.copy(pos);

      const geo = createNodeGeometry(node.kind);
      const edges = new THREE.EdgesGeometry(geo);
      const wireMat = new THREE.LineBasicMaterial({
        color,
        transparent: true,
        opacity: selectedIdRef.current === node.id ? 1 : 0.78,
      });
      const wire = new THREE.LineSegments(edges, wireMat);

      const shellMat = new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: selectedIdRef.current === node.id ? 0.24 : 0.08,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
      const shell = new THREE.Mesh(geo, shellMat);

      // Tiny bright core dot
      const coreGeo = new THREE.SphereGeometry(0.14, 12, 12);
      const coreMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
      const core = new THREE.Mesh(coreGeo, coreMat);

      group.add(shell, wire, core);
      scene.add(group);
      nodeVisualsRef.current.set(node.id, { wireMat, shellMat });
      disposables.push(geo, edges, wireMat, shellMat, coreGeo, coreMat);
      spinMeshes.push({
        mesh: group,
        speed: node.kind === "ai" || node.kind === "security" ? 0.45 : 0.14,
        kind: node.kind,
      });
    });

    // Curved Edges + Animated Data Packets
    type PacketItem = {
      mesh: THREE.Mesh;
      curve: THREE.QuadraticBezierCurve3;
      t: number;
      speed: number;
    };
    const packets: PacketItem[] = [];
    const packetGeo = new THREE.SphereGeometry(0.11, 10, 10);
    const packetMat = new THREE.MeshBasicMaterial({ color: palette.packet });
    disposables.push(packetGeo, packetMat);

    arch.edges.forEach((edge, idx) => {
      const a = positions.get(edge.from);
      const b = positions.get(edge.to);
      if (!a || !b) return;
      const mid = new THREE.Vector3()
        .addVectors(a, b)
        .multiplyScalar(0.5);
      mid.z += idx % 2 === 0 ? 0.85 : -0.85;
      const curve = new THREE.QuadraticBezierCurve3(a, mid, b);
      const pts = curve.getPoints(28);
      const lineGeo = new THREE.BufferGeometry().setFromPoints(pts);
      const activeEdge =
        Boolean(selectedIdRef.current) &&
        (edge.from === selectedIdRef.current || edge.to === selectedIdRef.current);
      const lineMat = new THREE.LineBasicMaterial({
        color: activeEdge ? 0xffffff : palette.edge,
        transparent: true,
        opacity: activeEdge ? 0.95 : 0.38,
      });
      scene.add(new THREE.Line(lineGeo, lineMat));
      edgeVisualsRef.current.push({ from: edge.from, to: edge.to, mat: lineMat });
      disposables.push(lineGeo, lineMat);

      const pkt = new THREE.Mesh(packetGeo, packetMat);
      scene.add(pkt);
      packets.push({
        mesh: pkt,
        curve,
        t: (idx * 0.23) % 1,
        speed: 0.22 + (idx % 3) * 0.06,
      });
    });

    // ResizeObserver for crisp container tracking
    const ro = new ResizeObserver(() => {
      if (!el) return;
      const w = el.clientWidth || 800;
      const h = el.clientHeight || 500;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    ro.observe(el);

    let rafId = 0;
    let last = performance.now();
    const tmpVec = new THREE.Vector3();

    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      spinMeshes.forEach(({ mesh, speed, kind }) => {
        if (kind === "ai" || kind === "security" || kind === "queue") {
          mesh.rotation.y += dt * speed;
        } else {
          mesh.rotation.y = Math.sin(now * 0.0005) * 0.08;
        }
      });

      packets.forEach((p) => {
        p.t = (p.t + dt * p.speed) % 1;
        p.curve.getPoint(p.t, tmpVec);
        p.mesh.position.copy(tmpVec);
      });

      controls.update();
      renderer.render(scene, camera);

      // Sync crisp 2D projected HTML labels to 3D nodes
      const w = el.clientWidth || 800;
      const h = el.clientHeight || 500;
      arch.nodes.forEach((node) => {
        const btn = labelElsRef.current.get(node.id);
        const pos = positions.get(node.id);
        if (!btn || !pos) return;
        tmpVec.copy(pos);
        tmpVec.y += node.kind === "client" ? 0.55 : 1.05;
        tmpVec.project(camera);
        const behind = tmpVec.z > 1;
        const x = (tmpVec.x * 0.5 + 0.5) * w;
        const y = (-tmpVec.y * 0.5 + 0.5) * h;
        btn.style.transform = `translate(-50%, -100%) translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
        btn.style.opacity = behind ? "0" : "1";
        btn.style.pointerEvents = behind ? "none" : "auto";
      });
    };
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      controls.dispose();
      renderer.domElement.removeEventListener("webglcontextlost", onContextLost);
      disposables.forEach((d) => d.dispose());
      grid.geometry.dispose();
      if (Array.isArray(grid.material)) {
        grid.material.forEach((m) => m.dispose());
      } else {
        grid.material.dispose();
      }
      renderer.dispose();
    };
  }, [arch, positions, theme]);

  if (!arch) {
    return (
      <div className="w-full h-full flex items-center justify-center text-sm font-mono text-neutral-400">
        3D architecture diagram unavailable for this project.
      </div>
    );
  }

  const resetCamera = () => {
    if (!cameraRef.current || !controlsRef.current) return;
    cameraRef.current.position.set(11.5, 5.8, 12.8);
    controlsRef.current.target.set(0, 0.1, 0);
    controlsRef.current.update();
  };

  return (
    <div className="relative w-full h-full min-h-[460px] rounded-xl overflow-hidden border border-neutral-800 bg-[#040914] select-none">
      {/* Three.js Canvas Mount */}
      <div ref={containerRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

      {webglError && (
        <div className="absolute inset-0 flex items-center justify-center bg-neutral-950/90 text-xs font-mono text-amber-400 p-6 text-center">
          {webglError}
        </div>
      )}

      {/* Floating 2D Projected Node Labels */}
      {!webglError && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          {arch.nodes.map((node) => {
            const active = selectedNode?.id === node.id;
            const hex = `#${KIND_COLOR[node.kind].toString(16).padStart(6, "0")}`;
            return (
              <button
                key={node.id}
                type="button"
                ref={(el) => {
                  if (el) labelElsRef.current.set(node.id, el);
                  else labelElsRef.current.delete(node.id);
                }}
                onClick={() => setSelectedNode(node)}
                className={cn(
                  "absolute left-0 top-0 px-2 py-1 rounded-md border text-left transition-colors backdrop-blur-md",
                  active
                    ? "bg-white/15 border-white text-white shadow-lg"
                    : "bg-slate-950/75 border-slate-700/80 text-slate-100 hover:border-white/70"
                )}
              >
                <div className="flex items-center gap-1.5 whitespace-nowrap">
                  <span
                    className="w-1.5 h-1.5 rounded-full shrink-0"
                    style={{ backgroundColor: hex }}
                  />
                  <span className="text-[10px] font-sans font-semibold leading-none">
                    {node.label}
                  </span>
                </div>
                <div className="text-[9px] font-mono text-slate-400 whitespace-nowrap leading-none mt-0.5">
                  {node.tech}
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Top Left Title & Hint */}
      <div className="absolute top-3 left-3 max-w-[60%] pointer-events-none">
        <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-lg bg-slate-950/80 border border-slate-800 backdrop-blur-md">
          <span
            className={cn("w-2 h-2 rounded-full animate-pulse", THEMES[theme].dot)}
          />
          <span className="text-[11px] font-mono text-slate-200 truncate">
            {arch.title}
          </span>
        </div>
        <p className="text-[10px] font-mono text-slate-400 mt-1 ml-1">
          Drag to orbit 360° · Scroll to zoom · Click any node to inspect
        </p>
      </div>

      {/* Top Right Controls */}
      <div className="absolute top-3 right-3 flex items-center gap-1.5">
        <div className="flex items-center rounded-lg bg-slate-950/85 border border-slate-800 p-0.5 backdrop-blur-md">
          {(["cyan", "crimson", "emerald"] as BlueprintTheme[]).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTheme(t)}
              className={cn(
                "px-2 py-1 rounded text-[10px] font-mono transition-colors",
                theme === t
                  ? "bg-white/15 text-white"
                  : "text-slate-400 hover:text-white"
              )}
            >
              {THEMES[t].name}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setAutoRotate((v) => !v)}
          aria-label={autoRotate ? "Pause rotation" : "Resume rotation"}
          className="p-1.5 rounded-lg bg-slate-950/85 border border-slate-800 text-slate-300 hover:text-white backdrop-blur-md"
        >
          {autoRotate ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
        </button>
        <button
          type="button"
          onClick={resetCamera}
          aria-label="Reset camera"
          className="p-1.5 rounded-lg bg-slate-950/85 border border-slate-800 text-slate-300 hover:text-white backdrop-blur-md"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Bottom Right Selected Node Inspector */}
      {selectedNode && (
        <div className="absolute bottom-3 right-3 max-w-xs w-[280px] rounded-xl bg-slate-950/88 border border-slate-700/90 p-3.5 backdrop-blur-md shadow-2xl font-sans">
          <div className="flex items-center justify-between gap-2 mb-1">
            <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
              Layer {selectedNode.layer + 1} · {LAYER_NAME[selectedNode.layer]}
            </span>
            <span
              className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-white/10 text-white"
              style={{
                border: `1px solid #${KIND_COLOR[selectedNode.kind].toString(16).padStart(6, "0")}80`,
              }}
            >
              {KIND_LABEL[selectedNode.kind]}
            </span>
          </div>
          <h4 className="text-sm font-bold text-white leading-snug">
            {selectedNode.label}
          </h4>
          <p className="text-[11px] font-mono text-sky-300 mt-0.5">
            {selectedNode.tech}
          </p>
          <p className="text-xs text-slate-300 leading-relaxed mt-2">
            {selectedNode.detail}
          </p>
        </div>
      )}

      {/* Bottom Left Compact Node Strip */}
      <div className="hidden md:flex absolute bottom-3 left-3 flex-wrap gap-1 max-w-[55%]">
        {arch.nodes.map((node) => (
          <button
            key={node.id}
            type="button"
            onClick={() => setSelectedNode(node)}
            className={cn(
              "px-2 py-1 rounded-md text-[10px] font-mono border backdrop-blur-md transition-colors",
              selectedNode?.id === node.id
                ? "bg-white/15 border-white text-white"
                : "bg-slate-950/75 border-slate-800 text-slate-400 hover:text-white"
            )}
          >
            {node.label}
          </button>
        ))}
      </div>
    </div>
  );
}
