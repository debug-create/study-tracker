"use client";

import { useNotifications } from "@/hooks/useNotifications";
import { Bell, BellOff } from "lucide-react";
import { Button } from "@/components/ui/button";

export function NotificationManager() {
  const { enabled, toggleNotifications } = useNotifications();

  return (
    <div className="flex items-center gap-2">
      <Button
        variant="ghost"
        size="icon"
        onClick={toggleNotifications}
        className="relative hover:bg-neutral-800 transition-colors"
        title={enabled ? "Disable Notifications" : "Enable Notifications"}
      >
        {enabled ? (
          <Bell className="h-5 w-5 text-neutral-100" />
        ) : (
          <BellOff className="h-5 w-5 text-neutral-500" />
        )}
        {/* Notification dot placeholder if needed */}
      </Button>
    </div>
  );
}
