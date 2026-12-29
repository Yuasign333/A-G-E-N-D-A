import { useEffect, useState } from "react";

export function useNotifications() {
  const [supported, setSupported] = useState(false);
  const [permission, setPermission] = useState("default");

  useEffect(() => {
    if (typeof window === "undefined" || !("Notification" in window)) return;
    setSupported(true);
    setPermission(Notification.permission);
  }, []);

  const request = async () => {
    if (!supported) return "unsupported";
    if (Notification.permission === "granted") return "granted";
    try {
      const result = await Notification.requestPermission();
      setPermission(result);
      return result;
    } catch {
      return "error";
    }
  };

  return { supported, permission, granted: permission === "granted", request };
}
