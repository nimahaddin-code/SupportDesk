import { z } from "zod";

export const customerSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Valid email is required"),
  company: z.string().optional(),
  plan: z.string().min(2).default("Starter")
});

export const agentSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Valid email is required"),
  role: z.enum(["ADMIN", "SUPPORT_AGENT", "QA"]).default("SUPPORT_AGENT")
});

export const ticketSchema = z.object({
  subject: z.string().min(4, "Subject is required"),
  description: z.string().min(10, "Description is required"),
  status: z.enum(["OPEN", "IN_PROGRESS", "WAITING_CUSTOMER", "RESOLVED"]).default("OPEN"),
  priority: z.enum(["LOW", "MEDIUM", "HIGH", "URGENT"]).default("MEDIUM"),
  category: z.string().min(2, "Category is required"),
  dueAt: z.string().optional().nullable(),
  customerId: z.string().min(1, "Customer is required"),
  assigneeId: z.string().optional().nullable()
});

export const noteSchema = z.object({
  body: z.string().min(4, "Note is required"),
  ticketId: z.string().min(1),
  agentId: z.string().min(1),
  isInternal: z.boolean().default(true)
});
