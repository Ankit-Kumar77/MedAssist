import type { Patient, Diagnosis } from "@shared/schema";

const CACHE_KEYS = {
  PATIENTS: "medassist-cache-patients",
  DIAGNOSES: "medassist-cache-diagnoses",
  LAST_SYNC: "medassist-last-sync",
};

export const offlineCache = {
  // Patients
  savePatients(patients: Patient[]) {
    try {
      localStorage.setItem(CACHE_KEYS.PATIENTS, JSON.stringify(patients));
      localStorage.setItem(CACHE_KEYS.LAST_SYNC, new Date().toISOString());
    } catch (error) {
      console.error("Failed to cache patients:", error);
    }
  },

  getPatients(): Patient[] | null {
    try {
      const cached = localStorage.getItem(CACHE_KEYS.PATIENTS);
      return cached ? JSON.parse(cached) : null;
    } catch (error) {
      console.error("Failed to retrieve cached patients:", error);
      return null;
    }
  },

  // Diagnoses
  saveDiagnoses(diagnoses: Diagnosis[]) {
    try {
      localStorage.setItem(CACHE_KEYS.DIAGNOSES, JSON.stringify(diagnoses));
      localStorage.setItem(CACHE_KEYS.LAST_SYNC, new Date().toISOString());
    } catch (error) {
      console.error("Failed to cache diagnoses:", error);
    }
  },

  getDiagnoses(): Diagnosis[] | null {
    try {
      const cached = localStorage.getItem(CACHE_KEYS.DIAGNOSES);
      return cached ? JSON.parse(cached) : null;
    } catch (error) {
      console.error("Failed to retrieve cached diagnoses:", error);
      return null;
    }
  },

  // Last sync time
  getLastSync(): Date | null {
    try {
      const lastSync = localStorage.getItem(CACHE_KEYS.LAST_SYNC);
      return lastSync ? new Date(lastSync) : null;
    } catch (error) {
      console.error("Failed to retrieve last sync time:", error);
      return null;
    }
  },

  // Clear all cache
  clearAll() {
    try {
      Object.values(CACHE_KEYS).forEach((key) => {
        localStorage.removeItem(key);
      });
    } catch (error) {
      console.error("Failed to clear cache:", error);
    }
  },
};
