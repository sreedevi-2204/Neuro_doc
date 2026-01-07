import { db } from "@/app/config/db"
import { SessionChatTable } from "@/app/config/schema"
import { currentUser } from "@clerk/nextjs/server"
import { NextRequest, NextResponse } from "next/server"
import { v4 as uuidv4 } from "uuid"
import { eq, desc } from 'drizzle-orm'; // Combined imports for eq and desc

// This function handles creating a new session (POST)
export async function POST(req: NextRequest) {
  const { notes, selectedDoctor } = await req.json()
  const user = await currentUser()

  try {
    const sessionId = uuidv4();

    const result = await db
      .insert(SessionChatTable)
      .values({
        sessionId: sessionId,
        createdBy: user?.primaryEmailAddress?.emailAddress,
        notes: notes,
        selectedDoctor: selectedDoctor,
        createdOn: new Date().toString(),
      })
      .returning(); 

    return NextResponse.json(result[0]);
  } catch (e) {
    console.error('Error creating session:', e);
    return NextResponse.json({ error: "Failed to create session" }, { status: 500 });
  }
}

// This function handles fetching session details (GET)
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const sessionId = searchParams.get('sessionId');
  const user = await currentUser();
  const userEmail = user?.primaryEmailAddress?.emailAddress;
  
  // 1. Initial check for missing Session ID
  if (!sessionId) {
    return NextResponse.json({ error: "Session ID is required" }, { status: 400 });
  }
  
  // 2. Wrap all core logic in a single try/catch block
  try {
    // SECURITY CHECK: If user is not logged in and fetching 'all', deny access.
    if (!userEmail && sessionId === 'all') {
        return NextResponse.json({ error: "Authentication required to view history." }, { status: 401 });
    }

    if (sessionId === 'all') {
      // Logic for fetching all sessions by user
      const result = await db
        .select()
        .from(SessionChatTable)
        //@ts-ignore
        .where(eq(SessionChatTable.createdBy, userEmail))
        .orderBy(desc(SessionChatTable.id)); 
      
      // Returning the full array of sessions for the history page
      return NextResponse.json(result); 

    } else {
      // Logic for fetching a specific session (by sessionId)
      const result = await db
        .select()
        .from(SessionChatTable)
        .where(eq(SessionChatTable.sessionId, sessionId)); 

      // Returning the single session data object
      return NextResponse.json(result[0]);
    }
    
  } catch (e) {
    console.error('Error fetching session details:', e);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
