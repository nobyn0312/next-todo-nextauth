import NextAuth, { NextAuthConfig } from "next-auth";
import Google from "next-auth/providers/google";


export const config: NextAuthConfig = {
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],
  basePath: "/api/auth",
  debug: true,
  pages: {
    signIn: "/auth/signin",
  },
  callbacks: {
    authorized({ request, auth }) {
      try {
        const { pathname } = request.nextUrl;
        // 認証が必要なページを指定（トップページは認証不要）
        if (pathname.startsWith("/dashboard") || pathname.startsWith("/protected")) {
          return !!auth;
        }
        return true;
      } catch (err) {
        console.log(err);
        return false;
      }
    },
    jwt({ token, trigger, session }) {
      if (trigger === "update") {
        token.name = session.user.name;
      }
      return token;
    },
    redirect({ url, baseUrl }) {
      // 認証後のリダイレクト先を指定
      if (url.startsWith("/")) return `${baseUrl}${url}`;
      else if (new URL(url).origin === baseUrl) return url;
      return `${baseUrl}/`;
    },
  },
}

export const {handlers , auth , signIn , signOut} = NextAuth(config)