import NextAuth, { type NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import api from "@/lib/api";

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error("Email ve şifre zorunlu");
        }

        try {
          // Backend'e POST /api/auth/login gönder
          const response = await api.post("/api/auth/login", {
            email: credentials.email,
            password: credentials.password,
          });

          const { token, user } = response.data;

          return {
            id: user.id.toString(),
            email: user.email,
            name: user.name,
            accessToken: token,
          };
        } catch (error: any) {
          throw new Error(error?.response?.data?.message || "Login başarısız");
        }
      },
    }),
  ],
  pages: {
    signIn: "/login",
    error: "/login",
  },
  callbacks: {
    // JWT callback - token'a accessToken ekle
    async jwt({ token, user }) {
      if (user) {
        token.accessToken = (user as any).accessToken;
        token.id = user.id;
      }
      return token;
    },
    // session'a token'ı ekle
    async session({ session, token }) {
      if (session.user) {
        (session.user as any).accessToken = token.accessToken as string;
        (session.user as any).id = token.id as string;
      }
      return session;
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60, // 30 gün
  },
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
