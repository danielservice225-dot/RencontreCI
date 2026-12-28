"use client";
import { useEffect } from "react";
export function Sw(){useEffect(()=>{navigator.serviceWorker?.register("/sw.js")},[]);return null}
