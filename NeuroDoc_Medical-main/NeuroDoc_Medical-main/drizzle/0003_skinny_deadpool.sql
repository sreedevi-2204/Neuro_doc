ALTER TABLE "sessionChatTable" RENAME COLUMN "selectedDoctors" TO "selectedDoctor";--> statement-breakpoint
ALTER TABLE "sessionChatTable" ALTER COLUMN "sessionId" SET DATA TYPE varchar(255);--> statement-breakpoint
ALTER TABLE "sessionChatTable" ALTER COLUMN "createdBy" SET DATA TYPE varchar(255);--> statement-breakpoint
ALTER TABLE "sessionChatTable" ALTER COLUMN "createdOn" SET DATA TYPE varchar(255);