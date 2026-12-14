import { useCallback, useEffect, useRef, useState } from "react";

export const useCopyToClipboard = (resetDelay = 1500) => {
  const [copiedValue, setCopiedValue] = useState<string | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const copy = useCallback(
    async (value: string | number): Promise<boolean> => {
      try {
        const text = String(value);
        await navigator.clipboard.writeText(text);

        setCopiedValue(text);

        if (timeoutRef.current) clearTimeout(timeoutRef.current);

        timeoutRef.current = setTimeout(() => {
          setCopiedValue(null);
        }, resetDelay);

        return true;
      } catch {
        return false;
      }
    },
    [resetDelay],
  );

  return { copiedValue, copy };
};
