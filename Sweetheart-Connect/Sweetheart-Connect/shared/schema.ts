import { pgTable, text, serial, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const responses = pgTable("responses", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  acceptedAt: timestamp("accepted_at").defaultNow(),
});

export const insertResponseSchema = createInsertSchema(responses).pick({
  name: true,
});

export type InsertResponse = z.infer<typeof insertResponseSchema>;
export type Response = typeof responses.$inferSelect;
