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
          query: {...JSON.parse(key).query, ...(["patients","scans","records","medicines","messages","sessions"].includes(operation)?{pageSize:100}:{})},
          signal: controller.signal,
        });
        if (["patients","scans","records","medicines","messages","sessions"].includes(operation) && data?.next) {
          let next=data.next;const seen=new Set();
          while(next&&!seen.has(next)){seen.add(next);const more=await call(operation,{...JSON.parse(key),query:{...JSON.parse(key).query,page:next,pageSize:100},signal:controller.signal});data.items.push(...more.items);next=more.next;}
        }
        if(operation === "messages") data.items.sort((a,b)=>new Date(a.createdAt)-new Date(b.createdAt));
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
    const timer = interval ? setInterval(() => {if(document.visibilityState === "visible") load();}, interval) : null;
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
