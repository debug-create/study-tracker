"use client";

import { useEffect, useState } from "react";
import { getNotifsPreference, saveNotifsPreference } from "@/lib/store";
import { requestNotificationPermission, scheduleDailyReminders } from "@/lib/notifications";

export function useNotifications() {
  const [enabled, setEnabled] = useState<boolean>(false);

  useEffect(() => {
    const pref = getNotifsPreference();
    setEnabled(pref);
    if (pref) {
      scheduleDailyReminders();
    }
  }, []);

  const toggleNotifications = async () => {
    if (!enabled) {
      const granted = await requestNotificationPermission();
      if (granted) {
        setEnabled(true);
        saveNotifsPreference(true);
        scheduleDailyReminders();
      } else {
        alert("Notification permission denied by browser.");
      }
    } else {
      setEnabled(false);
      saveNotifsPreference(false);
    }
  };

  return { enabled, toggleNotifications };
}
