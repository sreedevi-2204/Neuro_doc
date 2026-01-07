"use client";

import { useEffect, useRef, useState } from "react";
import axios from "axios";
import { useUser } from "@clerk/nextjs";
import { UserDetailContext } from "./context/UserDetailContext";

export type UsersDetail={
  name:string,
  email:string,
  credits:number
}

export default function Provider({ children }: { children: React.ReactNode }) {
  const { user } = useUser();
  const[UserDetail,setUserDetail]=useState <any>();
  const hasCreatedUser = useRef(false);

  const CreateNewUser = async () => {
    try {
      const result = await axios.post("/api/users");
      console.log(result.data);
      setUserDetail(result.data);
    } catch (error) {
      console.error("Error creating user:", error);
    }
  };

  useEffect(() => {
    if (user && !hasCreatedUser.current) {
      hasCreatedUser.current = true;
      CreateNewUser();
    }
  }, [user]);

  return (
    <div>
      <UserDetailContext.Provider value={{UserDetail,setUserDetail}}> 
          {children}
      </UserDetailContext.Provider> </div>
  )
}
