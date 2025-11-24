
import { withAuth } from "next-auth/middleware";

export default withAuth({
  pages: {
    signIn: "/login", // raha tsy admin, redirect any login
  },
  callbacks: {
    authorized: ({ token }) => token?.role === "admin", // jerena ny role
  },
});

export const config = {
  matcher: ["/admin/:path*"], // route rehetra eo ambanin'ny /admin
};
