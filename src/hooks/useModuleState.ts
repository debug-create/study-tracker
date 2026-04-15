"use client";

import { useEffect, useState } from "react";
import { getInitialState, saveState } from "@/lib/store";
import { Subject } from "@/lib/data";

export function useModuleState() {
  const [subjectsState, setSubjectsState] = useState<Record<string, Subject> | null>(null);

  useEffect(() => {
    setSubjectsState(getInitialState());
  }, []);

  const toggleModule = (subjectCode: string, moduleId: string) => {
    if (!subjectsState) return;

    setSubjectsState((prev) => {
      if (!prev) return prev;
      const newSubject = { ...prev[subjectCode] };
      const moduleIndex = newSubject.modules.findIndex((m) => m.id === moduleId);
      
      if (moduleIndex === -1) return prev;
      
      const newModule = { ...newSubject.modules[moduleIndex] };
      newModule.isDone = !newModule.isDone;
      if (newModule.isDone) {
        newModule.completedTopics = newModule.totalTopics;
      }
      
      newSubject.modules[moduleIndex] = newModule;

      const newState = {
        ...prev,
        [subjectCode]: newSubject,
      };
      saveState(newState);
      return newState;
    });
  };

  return { subjectsState, toggleModule };
}
