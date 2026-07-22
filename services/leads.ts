import type { Lead, LeadFormData } from "@/types";
import { randomUUID } from "crypto";

// In-memory storage — swap this module for a DB adapter (Prisma, Mongoose, etc.) later
// The interface stays the same; only this file changes.

const leads: Lead[] = [];

export async function createLead(data: LeadFormData): Promise<Lead> {
  const lead: Lead = {
    id: randomUUID(),
    ...data,
    createdAt: new Date().toISOString(),
  };
  leads.push(lead);
  return lead;
}

export async function getAllLeads(): Promise<Lead[]> {
  return [...leads];
}

export async function getLeadById(id: string): Promise<Lead | undefined> {
  return leads.find((l) => l.id === id);
}
