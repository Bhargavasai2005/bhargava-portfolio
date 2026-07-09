"use client";

import { motion } from "framer-motion";

const nodes = [
  { x: 50, y: 30, delay: 0 },
  { x: 150, y: 80, delay: 0.2 },
  { x: 250, y: 40, delay: 0.4 },
  { x: 350, y: 90, delay: 0.1 },
  { x: 120, y: 160, delay: 0.3 },
  { x: 280, y: 150, delay: 0.5 },
];

const connections = [
  [0, 1],
  [1, 2],
  [2, 3],
  [0, 4],
  [1, 4],
  [2, 5],
  [3, 5],
  [4, 5],
];

export function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-lg">
      <div className="absolute -inset-8 rounded-3xl bg-gradient-to-br from-primary/20 via-blue-500/10 to-violet-600/20 blur-3xl" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="relative overflow-hidden rounded-2xl border border-border/60 bg-card/90 p-6 shadow-2xl backdrop-blur-md"
      >
        <div className="mb-4 flex items-center gap-2 border-b border-border/60 pb-4">
          <div className="size-3 rounded-full bg-red-500/80" />
          <div className="size-3 rounded-full bg-yellow-500/80" />
          <div className="size-3 rounded-full bg-green-500/80" />
          <span className="ml-2 font-mono text-xs text-muted-foreground">
            model_pipeline.py
          </span>
        </div>

        <div className="space-y-2 font-mono text-xs sm:text-sm">
          <p>
            <span className="text-violet-400">import</span>{" "}
            <span className="text-foreground">torch, pandas</span>
          </p>
          <p>
            <span className="text-violet-400">from</span>{" "}
            <span className="text-foreground">transformers </span>
            <span className="text-violet-400">import</span>{" "}
            <span className="text-foreground">pipeline</span>
          </p>
          <p className="text-muted-foreground">{"# AI/ML inference pipeline"}</p>
          <p>
            <span className="text-blue-400">model</span> = pipeline(
          </p>
          <p className="pl-4">
            <span className="text-green-400">&quot;text-generation&quot;</span>,
          </p>
          <p className="pl-4">
            device=<span className="text-amber-400">0</span>
          </p>
          <p>)</p>
          <p>
            <span className="text-blue-400">output</span> = model.predict(
            <span className="text-green-400">data</span>)
          </p>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="absolute -right-4 -bottom-6 rounded-xl border border-primary/30 bg-card/95 px-4 py-3 shadow-xl backdrop-blur-md sm:-right-8"
      >
        <p className="text-xs text-muted-foreground">Model Accuracy</p>
        <p className="text-2xl font-bold text-primary">94.2%</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.65 }}
        className="absolute -top-4 -left-4 rounded-xl border border-violet-500/30 bg-card/95 px-4 py-3 shadow-xl backdrop-blur-md sm:-left-8"
      >
        <p className="text-xs text-muted-foreground">Stack</p>
        <p className="font-mono text-sm font-semibold">LLM · GenAI · ML</p>
      </motion.div>

      <svg
        viewBox="0 0 400 200"
        className="pointer-events-none absolute -bottom-16 left-1/2 w-full max-w-md -translate-x-1/2 opacity-60"
        aria-hidden
      >
        {connections.map(([from, to], i) => (
          <motion.line
            key={i}
            x1={nodes[from].x}
            y1={nodes[from].y}
            x2={nodes[to].x}
            y2={nodes[to].y}
            stroke="currentColor"
            strokeWidth="1"
            className="text-primary/40"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 + i * 0.1 }}
          />
        ))}
        {nodes.map((node, i) => (
          <motion.circle
            key={i}
            cx={node.x}
            cy={node.y}
            r="6"
            className="fill-primary"
            initial={{ scale: 0 }}
            animate={{ scale: [1, 1.2, 1] }}
            transition={{
              duration: 2,
              delay: node.delay + 1,
              repeat: Infinity,
              repeatDelay: 1,
            }}
          />
        ))}
      </svg>
    </div>
  );
}
