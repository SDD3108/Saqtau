"use client";
import { useEffect, useState, useCallback } from "react";
import { call } from "../api/client";
export function useResource(operation, options = {}, interval = 0) {
  const key = JSON.stringify(options);
  const [version, setVersion] = useState(0),
    [result, setResult] = useState({ key: null, data: null, error: null });
  const requestKey = operation + ":" + key + ":" + version;
  useEffect(() => {
    let active = true,
      inFlight = false;
    const controller = new AbortController();
    async function load() {
      if (inFlight) return;
      inFlight = true;
      try {
        const data = await call(operation, {
          ...JSON.parse(key),
          signal: controller.signal,
        });
        if (active) setResult({ key: requestKey, data, error: null });
      } catch (error) {
        if (active && error.name !== "CanceledError")
          setResult((previous) => ({
            key: requestKey,
            data: previous.key === requestKey ? previous.data : null,
            error,
          }));
      } finally {
        inFlight = false;
      }
    }
    load();
    const timer = interval ? setInterval(load, interval) : null;
    return () => {
      active = false;
      controller.abort();
      clearInterval(timer);
    };
  }, [operation, key, interval, requestKey]);
  const current = result.key === requestKey;
  return {
    data: current ? result.data : null,
    error: current ? result.error : null,
    loading: !current,
    reload: useCallback(() => setVersion((v) => v + 1), []),
    setData: useCallback(
      (data) => setResult({ key: requestKey, data, error: null }),
      [requestKey],
    ),
  };
}
