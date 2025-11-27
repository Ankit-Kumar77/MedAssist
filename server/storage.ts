import { type Patient, type InsertPatient, type Diagnosis, type InsertDiagnosis, type KnowledgeBase } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Patient operations
  getPatient(id: string): Promise<Patient | undefined>;
  getAllPatients(): Promise<Patient[]>;
  createPatient(patient: InsertPatient): Promise<Patient>;

  // Diagnosis operations
  getDiagnosis(id: string): Promise<Diagnosis | undefined>;
  getDiagnosesByPatient(patientId: string): Promise<Diagnosis[]>;
  getAllDiagnoses(): Promise<Diagnosis[]>;
  createDiagnosis(diagnosis: InsertDiagnosis): Promise<Diagnosis>;

  // Knowledge base operations
  addKnowledgeEntry(entry: Omit<KnowledgeBase, "id" | "createdAt">): Promise<KnowledgeBase>;
  searchKnowledge(symptoms: string[], ageGroup: string, gender: string): Promise<KnowledgeBase[]>;
}

export class MemStorage implements IStorage {
  private patients: Map<string, Patient>;
  private diagnoses: Map<string, Diagnosis>;
  private knowledgeBase: Map<string, KnowledgeBase>;

  constructor() {
    this.patients = new Map();
    this.diagnoses = new Map();
    this.knowledgeBase = new Map();
    
    // Initialize with some sample patients for demonstration
    this.initializeSampleData();
  }

  private initializeSampleData() {
    const samplePatients = [
      {
        id: randomUUID(),
        name: "Rajesh Kumar",
        age: 45,
        gender: "male",
        weight: 72,
        contactNumber: "+91 98765 43210",
        address: "Village Rampur, District Ghaziabad",
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        name: "Priya Sharma",
        age: 32,
        gender: "female",
        weight: 58,
        contactNumber: "+91 98765 43211",
        address: "Village Kamlapur, District Meerut",
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        name: "Amit Patel",
        age: 28,
        gender: "male",
        weight: 65,
        contactNumber: "+91 98765 43212",
        address: "Village Badarpur, District Noida",
        createdAt: new Date(),
      },
    ];

    samplePatients.forEach((patient) => {
      this.patients.set(patient.id, patient);
    });
  }

  // Patient operations
  async getPatient(id: string): Promise<Patient | undefined> {
    return this.patients.get(id);
  }

  async getAllPatients(): Promise<Patient[]> {
    return Array.from(this.patients.values()).sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
    );
  }

  async createPatient(insertPatient: InsertPatient): Promise<Patient> {
    const id = randomUUID();
    const patient: Patient = {
      ...insertPatient,
      id,
      createdAt: new Date(),
    };
    this.patients.set(id, patient);
    return patient;
  }

  // Diagnosis operations
  async getDiagnosis(id: string): Promise<Diagnosis | undefined> {
    return this.diagnoses.get(id);
  }

  async getDiagnosesByPatient(patientId: string): Promise<Diagnosis[]> {
    return Array.from(this.diagnoses.values())
      .filter((d) => d.patientId === patientId)
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  async getAllDiagnoses(): Promise<Diagnosis[]> {
    return Array.from(this.diagnoses.values()).sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
    );
  }

  async createDiagnosis(insertDiagnosis: InsertDiagnosis): Promise<Diagnosis> {
    const id = randomUUID();
    const diagnosis: Diagnosis = {
      ...insertDiagnosis,
      id,
      createdAt: new Date(),
      vitalSigns: insertDiagnosis.vitalSigns || null,
      treatmentProtocol: insertDiagnosis.treatmentProtocol || null,
      requiresReferral: insertDiagnosis.requiresReferral || false,
      referralReason: insertDiagnosis.referralReason || null,
    };
    this.diagnoses.set(id, diagnosis);
    return diagnosis;
  }

  // Knowledge base operations
  async addKnowledgeEntry(entry: Omit<KnowledgeBase, "id" | "createdAt">): Promise<KnowledgeBase> {
    const id = randomUUID();
    const knowledgeEntry: KnowledgeBase = {
      ...entry,
      id,
      createdAt: new Date(),
      outcome: entry.outcome || null,
    };
    this.knowledgeBase.set(id, knowledgeEntry);
    return knowledgeEntry;
  }

  async searchKnowledge(symptoms: string[], ageGroup: string, gender: string): Promise<KnowledgeBase[]> {
    return Array.from(this.knowledgeBase.values())
      .filter((entry) => {
        const symptomsMatch = symptoms.some((symptom) =>
          entry.symptoms.includes(symptom)
        );
        const ageGroupMatch = entry.ageGroup === ageGroup;
        const genderMatch = entry.gender === gender || entry.gender === "other";
        return symptomsMatch && ageGroupMatch && genderMatch;
      })
      .sort((a, b) => b.confidence - a.confidence);
  }
}

export const storage = new MemStorage();
