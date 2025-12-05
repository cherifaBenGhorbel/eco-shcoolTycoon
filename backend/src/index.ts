import Elysia, { t } from "elysia";
import { cors } from "@elysiajs/cors";
import { jwt } from "@elysiajs/jwt";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import "dotenv/config";

const prisma = new PrismaClient();

// Types
interface RegisterBody {
  email: string;
  firstname: string;
  lastname: string;
  password: string;
}

interface LoginBody {
  email: string;
  password: string;
}

interface SetRoleBody {
  role: string;
  isProprietary: boolean;
}

interface JWTPayload {
  userId: string;
  email: string;
}

// Create Elysia app
const app = new Elysia({
  prefix: "/api",
})
  .use(
    cors({
      origin: process.env.CORS_ORIGIN || "http://localhost:5173",
      credentials: true,
    })
  )
  .use(
    jwt({
      secret: process.env.JWT_SECRET || "your-secret-key",
      exp: "7d",
    })
  )
  // Helper middleware to get current user
  .derive(async ({ headers, set, jwt: jwtPlugin }) => {
    const authHeader = headers["authorization"];
    if (!authHeader) {
      return { user: null };
    }

    const token = authHeader.replace("Bearer ", "");
    try {
      const payload = await jwtPlugin.verify(token);
      return { user: payload as unknown as JWTPayload };
    } catch (err) {
      set.status = 401;
      return { user: null };
    }
  })
  
  // Root endpoint
  .get("/", async () => {
    return {
      message: "Eco School Tycoon API",
      version: "0.0.0",
      status: "online",
      timestamp: new Date().toISOString(),
    };
  })

  // ==================== AUTH ENDPOINTS ====================
  
  // Register endpoint
  .post(
    "/auth/register",
    async ({ body, set }) => {
      try {
        const { email, firstname, lastname, password } = body as RegisterBody;

        // Validation
        if (!email || !firstname || !lastname || !password) {
          set.status = 400;
          return { error: "Missing required fields" };
        }

        if (password.length < 6) {
          set.status = 400;
          return { error: "Password must be at least 6 characters" };
        }

        // Check if user exists
        const existingUser = await prisma.user.findUnique({
          where: { email },
        });

        if (existingUser) {
          set.status = 409;
          return { error: "User already exists" };
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create user
        const user = await prisma.user.create({
          data: {
            email,
            firstname,
            lastname,
            password: hashedPassword,
            role: "INITIAL",
          },
        });

        set.status = 201;
        return {
          message: "User registered successfully",
          user: {
            id: user.id,
            email: user.email,
            firstname: user.firstname,
            lastname: user.lastname,
          },
        };
      } catch (error) {
        console.error("Registration error:", error);
        set.status = 500;
        return { error: "Registration failed" };
      }
    },
    {
      body: t.Object({
        email: t.String({ format: "email" }),
        firstname: t.String(),
        lastname: t.String(),
        password: t.String(),
      }),
    }
  )

  // Login endpoint
  .post(
    "/auth/login",
    async ({ body, set, jwt: jwtPlugin }) => {
      try {
        const { email, password } = body as LoginBody;

        if (!email || !password) {
          set.status = 400;
          return { error: "Missing email or password" };
        }

        const user = await prisma.user.findUnique({
          where: { email },
        });

        if (!user) {
          set.status = 401;
          return { error: "Invalid credentials" };
        }

        // Check password
        const isValidPassword = await bcrypt.compare(password, user.password);
        if (!isValidPassword) {
          set.status = 401;
          return { error: "Invalid credentials" };
        }

        // Generate JWT
        const token = await jwtPlugin.sign({
          userId: user.id,
          email: user.email,
        });

        return {
          token,
          user: {
            id: user.id,
            email: user.email,
            firstname: user.firstname,
            lastname: user.lastname,
            role: user.role,
            isProprietary: user.isProprietary,
          },
        };
      } catch (error) {
        console.error("Login error:", error);
        set.status = 500;
        return { error: "Login failed" };
      }
    },
    {
      body: t.Object({
        email: t.String({ format: "email" }),
        password: t.String(),
      }),
    }
  )

  // ==================== USER ENDPOINTS ====================

  // Get current user
  .get("/user/current", async ({ user, set }) => {
    if (!user) {
      set.status = 401;
      return { error: "Unauthorized" };
    }

    try {
      const currentUser = await prisma.user.findUnique({
        where: { id: user.userId },
        select: {
          id: true,
          email: true,
          firstname: true,
          lastname: true,
          role: true,
          isProprietary: true,
          createdAt: true,
        },
      });

      if (!currentUser) {
        set.status = 404;
        return { error: "User not found" };
      }

      return currentUser;
    } catch (error) {
      console.error("Get current user error:", error);
      set.status = 500;
      return { error: "Failed to get user" };
    }
  })

  // Get current user role
  .get("/user/current/getrole", async ({ user, set }) => {
    if (!user) {
      set.status = 401;
      return { error: "Unauthorized" };
    }

    try {
      const currentUser = await prisma.user.findUnique({
        where: { id: user.userId },
        select: { role: true, isProprietary: true },
      });

      if (!currentUser) {
        set.status = 404;
        return { error: "User not found" };
      }

      return {
        role: currentUser.role,
        isProprietary: currentUser.isProprietary,
      };
    } catch (error) {
      console.error("Get role error:", error);
      set.status = 500;
      return { error: "Failed to get role" };
    }
  })

  // Set current user role
  .patch(
    "/user/current/setrole",
    async ({ user, body, set }) => {
      if (!user) {
        set.status = 401;
        return { error: "Unauthorized" };
      }

      try {
        const { role, isProprietary } = body as SetRoleBody;

        if (!role) {
          set.status = 400;
          return { error: "Role is required" };
        }

        // Validate role
        const validRoles = ["INITIAL", "TEACHER", "STUDENT", "ADMIN"];
        if (!validRoles.includes(role)) {
          set.status = 400;
          return {
            error: "Invalid role. Must be one of: INITIAL, TEACHER, STUDENT, ADMIN",
          };
        }

        const updatedUser = await prisma.user.update({
          where: { id: user.userId },
          data: {
            role,
            isProprietary: isProprietary ?? false,
          },
          select: {
            id: true,
            email: true,
            role: true,
            isProprietary: true,
          },
        });

        return {
          message: "Role updated successfully",
          user: updatedUser,
        };
      } catch (error) {
        console.error("Set role error:", error);
        set.status = 500;
        return { error: "Failed to update role" };
      }
    },
    {
      body: t.Object({
        role: t.String(),
        isProprietary: t.Boolean(),
      }),
    }
  )

// Start server using Node.js http module
import http from "http";

const port = process.env.PORT || 3000;
const corsOrigin = process.env.CORS_ORIGIN || "http://localhost:5173";

const server = http.createServer(async (req, res) => {
  // Add CORS headers
  res.setHeader("Access-Control-Allow-Origin", corsOrigin);
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, PATCH, DELETE, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
  res.setHeader("Access-Control-Allow-Credentials", "true");

  // Handle preflight requests
  if (req.method === "OPTIONS") {
    res.writeHead(200);
    res.end();
    return;
  }

  const url = new URL(req.url || "/", `http://${req.headers.host}`);
  
  try {
    // Read body for POST/PATCH/PUT requests
    let body: any = null;
    if (req.method !== "GET" && req.method !== "HEAD") {
      body = await new Promise<Buffer>((resolve, reject) => {
        const chunks: Buffer[] = [];
        req.on("data", (chunk) => chunks.push(chunk));
        req.on("end", () => resolve(Buffer.concat(chunks)));
        req.on("error", reject);
      });
    }

    const response = await app.fetch(
      new Request(url, {
        method: req.method,
        headers: req.headers as any,
        body: body && body.length > 0 ? body : null,
        duplex: body ? ("half" as any) : undefined,
      })
    );

    res.writeHead(response.status, Object.fromEntries(response.headers));
    res.end(await response.text());
  } catch (error) {
    console.error("Request error:", error);
    res.writeHead(500);
    res.end("Internal Server Error");
  }
});

server.listen(port, () => {
  console.log(`🚀 Server running on http://localhost:${port}`);
  console.log(`📚 API Docs: http://localhost:${port}/api`);
  console.log(`🔒 CORS enabled for: ${corsOrigin}`);
});

export default app;
