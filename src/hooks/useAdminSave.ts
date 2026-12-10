"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAdminMutation } from "@/hooks/useAdminMutation";

/**
 * Whole-form save for admin editors: one JSON request, then `router.refresh()`. Builds on
 * `useAdminMutation` (saving/error plumbing) and adds a success flag. Edit the form and call
 * `reset()` to clear the success/error message.
 */
export function useAdminSave<Payload = unknown>(opts: { url: string; method?: "PUT" | "POST" | "PATCH" }) {
  const router = useRouter();
  const { url, method = "PUT" } = opts;
  const { saving, error, setError, run } = useAdminMutation();
  const [success, setSuccess] = useState(false);

  const reset = useCallback(() => {
    setSuccess(false);
    setError("");
  }, [setError]);

  const save = useCallback(
    async (payload: Payload): Promise<boolean> => {
      setSuccess(false);
      const data = await run(
        () => fetch(url, { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) }),
        "Save failed",
      );
      if (data === null) return false;
      setSuccess(true);
      router.refresh();
      return true;
    },
    [url, method, run, router],
  );

  return { save, saving, error, success, reset };
}

/** Warns before leaving the page while a form has unsaved edits. */
export function useUnsavedChangesGuard(dirty: boolean) {
  useEffect(() => {
    if (!dirty) return;
    const onBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = "";
    };
    window.addEventListener("beforeunload", onBeforeUnload);
    return () => window.removeEventListener("beforeunload", onBeforeUnload);
  }, [dirty]);
}
