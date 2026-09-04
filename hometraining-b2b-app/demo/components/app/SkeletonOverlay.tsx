"use client";

import { BONES, type ExerciseId, type Joint, type Pt, type Skeleton } from "@/lib/pose";

const FAR_BONES = new Set([
  "shoulder|elbowFar", "elbowFar|wristFar", "hip|kneeFar", "kneeFar|ankleFar",
]);
const FAR_JOINT_SET = new Set<Joint>(["elbowFar", "wristFar", "kneeFar", "ankleFar", "neck", "toe", "heel"]);

export default function SkeletonOverlay({
  exercise,
  skeleton,
  vertex,
  active,
}: {
  exercise: ExerciseId;
  skeleton: Skeleton;
  vertex: Pt;
  active: boolean;
}) {
  // 누워서 하는 종목은 화면 아래쪽에 몰리므로 시야를 내려 맞춘다
  const top = exercise === "squat" ? 0 : 20;
  return (
    <svg
      viewBox={`-20 ${top} 175 200`}
      preserveAspectRatio="xMidYMid meet"
      className="absolute inset-0 h-full w-full"
      aria-hidden="true"
    >
      <line x1="-20" y1="182" x2="155" y2="182" stroke="var(--c-line)" strokeWidth="0.6" />

      {BONES.map(([a, b]) => {
        const far = FAR_BONES.has(`${a}|${b}`);
        const p = skeleton[a];
        const q = skeleton[b];
        return (
          <line
            key={`${a}-${b}`}
            x1={p.x} y1={p.y} x2={q.x} y2={q.y}
            stroke={far ? "var(--c-muted)" : "var(--c-accent)"}
            strokeWidth={far ? 1.4 : 2.1}
            strokeLinecap="round"
            opacity={far ? 0.45 : 1}
          />
        );
      })}

      <circle
        cx={skeleton.head.x}
        cy={skeleton.head.y}
        r="7"
        fill="none"
        stroke="var(--c-accent)"
        strokeWidth="2"
      />

      {(Object.keys(skeleton) as Joint[])
        .filter((j) => j !== "head")
        .map((j) => {
          const far = FAR_JOINT_SET.has(j);
          const p = skeleton[j];
          return (
            <circle
              key={j}
              cx={p.x}
              cy={p.y}
              r={far ? 1.7 : 2.6}
              fill={far ? "var(--c-muted)" : "var(--c-accent)"}
              opacity={far ? 0.5 : 1}
            />
          );
        })}

      <circle
        cx={vertex.x}
        cy={vertex.y}
        r="9"
        fill="none"
        stroke={active ? "var(--c-accent)" : "var(--c-muted)"}
        strokeWidth="1.2"
        opacity={active ? 0.9 : 0.45}
      />
    </svg>
  );
}
