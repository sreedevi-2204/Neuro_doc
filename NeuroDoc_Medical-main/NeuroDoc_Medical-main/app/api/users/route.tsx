import { NextRequest, NextResponse } from "next/server";
import { db } from "@/app/config/db";
import { usersTable } from "@/app/config/schema";
import { currentUser } from "@clerk/nextjs/server";
import { eq } from "drizzle-orm";

export async function POST(req: NextRequest) {
  try {
    const user = await currentUser();

    if (!user || !user.primaryEmailAddress?.emailAddress) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const email = user.primaryEmailAddress.emailAddress;

    // Check if user already exists
    const users = await db
      .select()
      .from(usersTable)
      .where(eq(usersTable.email, email));

    // If user does not exist, insert
    if (users.length === 0) {
      const result = await db
        .insert(usersTable)
        .values({
          name: user.fullName ?? "",
          email,
          credits: 10,
        })
        .returning(); // ✅ Fix: return inserted row(s)

      return NextResponse.json(result[0]); // ✅ return new user
    }

    return NextResponse.json(users[0]); // return existing user
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : e });
  }
}



