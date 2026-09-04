"use client";

import { useCallback, useEffect, useState } from "react";
import PhoneFrame, { StatusBar } from "@/components/PhoneFrame";
import LockScreen from "./LockScreen";
import InviteScreen from "./InviteScreen";
import HomeScreen from "./HomeScreen";
import MissionScreen from "./MissionScreen";
import RecordsScreen from "./RecordsScreen";
import MyScreen from "./MyScreen";
import WorkoutScreen, { type SessionResult } from "./WorkoutScreen";
import ResultScreen from "./ResultScreen";
import TabBar, { type TabId } from "./TabBar";
import type { ExerciseId } from "@/lib/pose";
import {
  BASE_PROGRESS, appendLog, clearLogs, readLogs, readProgress, resetProgress,
  writeProgress, type Progress, type SessionLog,
} from "@/lib/store";

type Screen = "lock" | "invite" | TabId | "workout" | "result";

export default function AppShell() {
  const [screen, setScreen] = useState<Screen>("lock");
  const [tab, setTab] = useState<TabId>("home");
  const [progress, setProgress] = useState<Progress>(BASE_PROGRESS);
  const [logs, setLogs] = useState<SessionLog[]>([]);
  const [exercise, setExercise] = useState<ExerciseId>("squat");
  const [result, setResult] = useState<SessionResult | null>(null);

  useEffect(() => {
    setProgress(readProgress());
    setLogs(readLogs());
  }, []);

  const startWorkout = useCallback((id: ExerciseId) => {
    setExercise(id);
    setScreen("workout");
  }, []);

  const finishWorkout = useCallback((r: SessionResult) => {
    setProgress((prev) => {
      const next = { ...prev, [r.exercise]: prev[r.exercise] + r.value };
      writeProgress(next);
      return next;
    });
    const log: SessionLog = {
      id: `${Date.now()}`,
      exercise: r.exercise,
      value: r.value,
      durationSec: r.durationSec,
      errors: r.errors,
      at: new Date().toISOString(),
    };
    appendLog(log);
    setLogs((prev) => [log, ...prev]);
    setResult(r);
    setScreen("result");
  }, []);

  const goTab = (id: TabId) => {
    setTab(id);
    setScreen(id);
  };

  if (screen === "lock") {
    return (
      <PhoneFrame>
        <LockScreen onUnlock={() => setScreen("invite")} />
      </PhoneFrame>
    );
  }

  if (screen === "invite") {
    return (
      <PhoneFrame>
        <div className="flex h-full flex-col bg-bg">
          <StatusBar />
          <InviteScreen onJoin={() => { setTab("home"); setScreen("home"); }} />
        </div>
      </PhoneFrame>
    );
  }

  if (screen === "workout") {
    return (
      <PhoneFrame>
        <WorkoutScreen
          exercise={exercise}
          onFinish={finishWorkout}
          onExit={() => setScreen(tab)}
        />
      </PhoneFrame>
    );
  }

  if (screen === "result" && result) {
    return (
      <PhoneFrame>
        <div className="flex h-full flex-col bg-bg">
          <StatusBar />
          <ResultScreen
            result={result}
            progress={progress}
            onConfirm={() => { setTab("home"); setScreen("home"); }}
          />
        </div>
      </PhoneFrame>
    );
  }

  return (
    <PhoneFrame>
      <div className="flex h-full flex-col bg-bg">
        <StatusBar />
        {screen === "home" && <HomeScreen progress={progress} onStart={startWorkout} />}
        {screen === "mission" && <MissionScreen progress={progress} onStart={startWorkout} />}
        {screen === "records" && <RecordsScreen logs={logs} />}
        {screen === "my" && (
          <MyScreen
            onReset={() => {
              setProgress(resetProgress());
              clearLogs();
              setLogs([]);
            }}
          />
        )}
        <TabBar active={tab} onChange={goTab} />
      </div>
    </PhoneFrame>
  );
}
