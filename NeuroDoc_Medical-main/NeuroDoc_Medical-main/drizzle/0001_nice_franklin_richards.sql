CREATE TABLE "SessionChatTable" (
	"sessionId" varchar(255) NOT NULL,
	"createdBy" varchar(255) NOT NULL,
	"notes" text NOT NULL,
	"selectedDoctor" jsonb NOT NULL,
	"createdOn" varchar(255) NOT NULL,
	"conversation" jsonb,
	"report" jsonb
);
