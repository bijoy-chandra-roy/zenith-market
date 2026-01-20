import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

const handler = NextAuth({
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        // Updated with your specific submission credentials
        if (
          credentials?.email === "demo@user.com" &&
          credentials?.password === "Demo1234"
        ) {
          return {
            id: "1",
            name: "Demo User",
            email: "demo@user.com",
            role: "user",
          };
        }
        return null;
      },
    }),
  ],
  pages: {
    signIn: "/login",
  },
  session: {
    strategy: "jwt",
  },
  secret: process.env.NEXTAUTH_SECRET || "submission_secret_key_123",
});

export { handler as GET, handler as POST };