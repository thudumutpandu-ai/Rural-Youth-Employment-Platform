import { useCallback, useEffect, useState } from "react";
import { getNotifications } from "../services/api";
import { useAuth } from "./auth";

const REFRESH_MS = 60000;

// Number of unread notifications for the bell icon.
// Refreshes every minute and whenever notifications are read.
export default function useUnreadCount() {
  const loggedIn = useAuth();
  const [count, setCount] = useState(0);

  const refresh = useCallback(async () => {
    try {
      const data = await getNotifications();
      setCount(data?.unreadCount || 0);
    } catch (error) {
      // The bell is optional - ignore errors silently
    }
  }, []);

  useEffect(() => {
    if (!loggedIn) {
      setCount(0);
      return undefined;
    }

    refresh();

    const timer = setInterval(refresh, REFRESH_MS);
    window.addEventListener("notifications-read", refresh);

    return () => {
      clearInterval(timer);
      window.removeEventListener("notifications-read", refresh);
    };
  }, [loggedIn, refresh]);

  return count;
}
