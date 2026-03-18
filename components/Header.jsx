"use client";

import { SignInButton, SignUpButton, SignOutButton, UserButton } from "@clerk/nextjs";

const Header = () => {
  return (
    <header>

      <SignInButton />

      <SignUpButton>
        <button>Sign Up</button>
      </SignUpButton>

      <SignOutButton>
        <button>Sign Out</button>
      </SignOutButton>

      <UserButton />

    </header>
  );
};

export default Header;