// lib/auth.js
// NextAuth configuration for the Pages Router
//
// KEY DIFFERENCE from App Router:
//   App Router  → auth.js at project root, exports { handlers, signIn, signOut, auth }
//   Pages Router → lib/auth.js, exports authOptions object only
//                  The actual route lives at pages/api/auth/[...nextauth].js
//
// We also add "callbacks" here so that session.user.id is available in components.
// Without this, session.user only has { name, email, image }.

import CredentialsProvider from "next-auth/providers/credentials";

// Hardcoded users (same as your original auth.js)
// In a real app these would come from a database
const USERS = [
  { id: "1", name: "Ram",     email: "Ram1@yahoo.com",     password: "ram@123" },
  { id: "2", name: "John",    email: "John2@yahoo.com",    password: "John2@123" },
  { id: "3", name: "Smith",   email: "Smith3@yahoo.com",   password: "Smith3@123" },
  { id: "4", name: "Allen",   email: "Allen4@yahoo.com",   password: "Allen4@123" },
  { id: "5", name: "Nicoles", email: "Nicoles5@yahoo.com", password: "Nicoles5@123" },
];

export const authOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      // These fields appear on the default NextAuth sign-in page (if you use it)
      credentials: {
        email:    { label: "Email",    type: "email" },
        password: { label: "Password", type: "password" },
      },
      // authorize() is called when user submits login form
      // Return a user object on success, or null on failure
      async authorize(credentials) {
        const found = USERS.find((u) => u.email === credentials.email);
        if (found && found.password === credentials.password) {
          // Return only safe fields (never return password)
          return { id: found.id, name: found.name, email: found.email };
        }
        return null; // login failed
      },
    }),
  ],

  // callbacks let you customize what goes into the JWT token and session
  callbacks: {
    // jwt() runs when a token is created or updated
    // We copy user.id into the token so we can access it later
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id; // user.id is only available on first sign-in
      }
      return token;
    },

    // session() runs whenever session data is accessed in a component
    // We copy token.id into session.user so components can read session.user.id
    async session({ session, token }) {
      if (token?.id) {
        session.user.id = token.id;
      }
      return session;
    },
  },

  // Where to redirect when login is needed
  pages: {
    signIn: "/login", // use our custom login page instead of NextAuth's default
  },

  session: {
    strategy: "jwt",   // store session in a JWT cookie (not a database)
    maxAge: 60 * 60,   // session expires after 1 hour
  },
};
