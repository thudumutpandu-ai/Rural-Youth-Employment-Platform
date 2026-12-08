import React from "react";
import { Link } from "react-router-dom";
import useUnreadCount from "../utils/useUnreadCount";
import "../styles/portal.css";

export default function NotificationBell() {
  const count = useUnreadCount();

  return (
    <Link
      to="/youth/notifications"
      className="bell-link"
      aria-label={
        count > 0 ? `${count} new notifications` : "Notifications"
      }
      title="Notifications"
    >
      🔔
      {count > 0 && (
        <span className="bell-badge">{count > 9 ? "9+" : count}</span>
      )}
    </Link>
  );
}
