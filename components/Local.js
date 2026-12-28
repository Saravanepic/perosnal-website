"use client";
import { useSyncExternalStore } from "react";

// Default rate -> US and UK rate
const US_UK = [["$35", "$45"], ["$1,200", "$1,600"]];
const isUsUk = () => /(?:^|; )cc=(US|GB)(?:;|$)/.test(document.cookie);
const subscribe = () => () => {};

// Wrap any text that mentions a price: <Local>{"$35/hour"}</Local>
export default function Local({ children }) {
  const usUk = useSyncExternalStore(subscribe, isUsUk, () => false);
  if (!usUk || typeof children !== "string") return children;
  return US_UK.reduce((text, [base, local]) => text.replaceAll(base, local), children);
}
