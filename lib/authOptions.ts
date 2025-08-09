import { NextAuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials";
import { connectDB } from "./database";
import User, { IUser } from "@/app/models/User";
import { generateFromEmail, generateUsername } from "unique-username-generator";
export const authOptions: NextAuthOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
      profile(profile) {
        return {
          id: profile.sub,
          name: profile.name,
          email: profile.email,
        };
      },
    }),

    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: { label: "email", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials || !credentials.email || !credentials.password) {
          throw new Error("Email and password are required");
        }
        try {
          await connectDB();
          const { email, password } = credentials;
          const user = await User.findOne({ email }).select("+password");
          if (!user) {
            throw new Error("Invalid email or password");
          }
          if (password != user.password) {
            throw new Error("Invalid email or password");
          }
          return { id: user._id, email: user.email, username: user.username };
        } catch (error: any) {
          console.log("Failed to authorize user", error);
          throw new Error(error.message);
        }
      },
    }),
  ],
  callbacks: {
    async signIn({ account, user }) {
      if (account?.provider == "google") {
        const { email } = user;
        console.log("user ID from google auth",user.id);
        try {
          await connectDB();
          let alreadyUser = await User.findOne({ email });
          if (!alreadyUser) {
            let username = generateFromEmail(email!, 3);
            let usernameExists = await User.findOne({ username });
            let counter = 1;
            while (usernameExists) {
              username = `${generateFromEmail(email!, 3)}-${counter}`; 
              usernameExists = await User.findOne({ username });
              counter++;
              if (counter > 10)
                throw new Error("Could not generate unique username");
            }
           alreadyUser = await User.create({
              email: user.email,
              providerId: user.id,
              avatar: user.image,
              username: username,
            });
          }
          user.id = alreadyUser._id.toString();
          user.username = alreadyUser.username;
          return true;
        } catch (error) {
          console.log(error);
          throw new Error("Registration failed");
        }
      }

      if (account?.provider == "credentials") return true;

      return false;
    },

    async jwt({ token, user, account }) {

      if (user) {
        token.id = user.id;
        token.email = user.email;
        token.username = user.username!;
      }
      return token;
    },
    async session({ session, token }) {
    
      if (token && session.user) {
        session.user.id = token.id as string;
        session.user.email = token.email as string;
        session.user.username = token.username as string;
      }
      return session;
    },
  },
  pages: {
    signIn: "/login",
    error: "/login",
  },
  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60,
  },
  secret: process.env.NEXTAUTH_SECRET,
};
