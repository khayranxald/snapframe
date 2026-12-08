"use client";
// 📍 src/hooks/useCamera.ts

import { useState, useCallback, useRef } from "react";
import type { RefObject } from "react";
import Webcam from "react-webcam";

export type CameraStatus = "idle" | "requesting" | "active" | "denied" | "error" | "loading";

export type FacingMode = "user" | "environment";

export interface UseCameraReturn {
  status: CameraStatus;
  facingMode: FacingMode;
  isMirrored: boolean;
  errorMessage: string | null;
  isReady: boolean;
  webcamRef: RefObject<Webcam | null>;
  requestCamera: () => void;
  stopCamera: () => void;
  switchCamera: () => void;
  toggleMirror: () => void;
  capturePhoto: () => string | null;
  handleUserMedia: () => void;
  handleError: (err: string | DOMException) => void;
}

export function useCamera(): UseCameraReturn {
  const webcamRef = useRef<Webcam>(null);

  const [status, setStatus] = useState<CameraStatus>("idle");
  const [facingMode, setFacingMode] = useState<FacingMode>("user");
  const [isMirrored, setIsMirrored] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const requestCamera = useCallback(() => {
    setStatus("requesting");
    setErrorMessage(null);
  }, []);

  const stopCamera = useCallback(() => {
    const stream = webcamRef.current?.video?.srcObject as MediaStream | null;
    if (stream) stream.getTracks().forEach((t) => t.stop());
    setStatus("idle");
  }, []);

  const switchCamera = useCallback(() => {
    setFacingMode((prev) => {
      const next = prev === "user" ? "environment" : "user";
      setIsMirrored(next === "user");
      return next;
    });
  }, []);

  const toggleMirror = useCallback(() => setIsMirrored((p) => !p), []);

  const capturePhoto = useCallback((): string | null => {
    if (!webcamRef.current) return null;

    // Tidak paksa width/height — biarkan kamera ambil resolusi aslinya
    // getScreenshot() tanpa argument = ambil sesuai stream video
    const imageSrc = webcamRef.current.getScreenshot();
    return imageSrc;
  }, []);

  const handleUserMedia = useCallback(() => {
    setStatus("active");
    setErrorMessage(null);
  }, []);

  const handleError = useCallback((err: string | DOMException) => {
    const name = typeof err === "string" ? err : err.name;
    const msg = typeof err === "string" ? err : err.message;

    if (name === "NotAllowedError" || name === "PermissionDeniedError") {
      setStatus("denied");
      setErrorMessage("Izin kamera ditolak. Aktifkan di pengaturan browser.");
    } else if (name === "NotFoundError") {
      setStatus("error");
      setErrorMessage("Kamera tidak ditemukan.");
    } else if (name === "NotReadableError") {
      setStatus("error");
      setErrorMessage("Kamera sedang digunakan aplikasi lain.");
    } else {
      setStatus("error");
      setErrorMessage(msg || "Terjadi kesalahan pada kamera.");
    }
  }, []);

  return {
    status,
    facingMode,
    isMirrored,
    errorMessage,
    isReady: status === "active",
    webcamRef,
    requestCamera,
    stopCamera,
    switchCamera,
    toggleMirror,
    capturePhoto,
    handleUserMedia,
    handleError,
  };
}
