"use client";
import { useEffect } from "react";

/** Tells the dashboard which missing address was visited. */
export default function NotFoundBeacon() {
  useEffect(() => {
    fetch("/api/not-found/", { method: "POST", body: location.pathname, keepalive: true }).catch(() => {});
  }, []);
  return null;
}
