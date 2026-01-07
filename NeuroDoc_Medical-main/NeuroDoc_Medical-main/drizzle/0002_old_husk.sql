CREATE TABLE "sessionChatTable" (
	"id" serial PRIMARY KEY NOT NULL,
	"sessionId" varchar NOT NULL,
	"notes" text,
	"selectedDoctors" json,
	"conversation" json,
	"report" json,
	"createdBy" varchar,
	"createdOn" varchar
);
--> statement-breakpoint
ALTER TABLE "SessionChatTable" DISABLE ROW LEVEL SECURITY;--> statement-breakpoint
DROP TABLE "SessionChatTable" CASCADE;--> statement-breakpoint
ALTER TABLE "users" ALTER COLUMN "id" SET DATA TYPE serial;--> statement-breakpoint
ALTER TABLE "users" ALTER COLUMN "id" DROP IDENTITY;--> statement-breakpoint
ALTER TABLE "sessionChatTable" ADD CONSTRAINT "sessionChatTable_createdBy_users_email_fk" FOREIGN KEY ("createdBy") REFERENCES "public"."users"("email") ON DELETE no action ON UPDATE no action;