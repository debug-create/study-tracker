export const scheduleDailyReminders = () => {
    if (!("Notification" in window) || Notification.permission !== "granted") {
      return;
    }
  
    // Cancel any existing timeouts in a real app, 
    // for this demo we'll just schedule basic timeouts from now if they are within today
    const now = new Date();
    
    const scheduleForTime = (hour: number, minute: number, message: string) => {
      const targetTime = new Date(now);
      targetTime.setHours(hour, minute, 0, 0);
      
      const delay = targetTime.getTime() - now.getTime();
      
      // Only schedule if it's in the future and within the next 24 hours
      if (delay > 0 && delay < 24 * 60 * 60 * 1000) {
        setTimeout(() => {
          new Notification("Tracker Reminder", {
            body: message,
            icon: "/favicon.ico",
          });
        }, delay);
      }
    };
  
    // 8:00 AM
    scheduleForTime(8, 0, "Good morning! Today's focus: PAO, OS. Let's go \uD83D\uDD25");
    // 2:00 PM
    scheduleForTime(14, 0, "Afternoon check-in: Have you completed your morning modules?");
    // 8:00 PM  
    scheduleForTime(20, 0, "Evening session: 2 hours left for today's study goal. You've got this.");
    // 11:00 PM
    scheduleForTime(23, 0, "End of day: Mark today's modules as done before you sleep.");
  };

  export const requestNotificationPermission = async (): Promise<boolean> => {
    if (!("Notification" in window)) {
        return false;
    }
    if (Notification.permission === "granted") {
        return true;
    }
    const permission = await Notification.requestPermission();
    return permission === "granted";
  };
