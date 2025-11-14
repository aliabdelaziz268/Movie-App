"use client";

import { useSession, signIn, signOut } from "next-auth/react";

export default function AuthButtons() {
  const { data: session } = useSession();

  if (session) {
    return (
      <div className="text-white">
        {/* Signed in as {session.user.email} <br /> */}
        <button className="btn btn-danger mt-2" onClick={() => signOut()}>
          Sign out
        </button>
      </div>
    );
  }

  return (
    <div className="d-flex gap-2">
      <button className="btn btn-danger" onClick={() => signIn("github")}>
        Sign in with GitHub
      </button>
    </div>
  );
}
