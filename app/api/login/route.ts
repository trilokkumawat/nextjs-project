import { NextRequest, NextResponse } from "next/server";
import { authenticateUser } from "@/app/controller/login_controller";
import { cookies } from "next/headers";

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { email, password } = body;

        // Validate input
        if (!email || !password) {
            return NextResponse.json(
                { success: false, message: "Email and password are required" },
                { status: 400 }
            );
        }

        // Authenticate user
        const result = await authenticateUser(email, password);

        if (!result.success) {
            return NextResponse.json(
                { success: false, message: result.message },
                { status: 401 }
            );
        }

        // Set session cookie (in a real app, you might want to use JWT or a proper session store)
        const cookieStore = await cookies();
        cookieStore.set("user-session", JSON.stringify({
            userId: result.user.id.toString(),
            email: result.user.email,
            name: result.user.name,
        }), {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            maxAge: 60 * 60 * 24 * 7, // 7 days
        });

        return NextResponse.json({
            success: true,
            message: "Login successful",
            user: result.user,
        });
    } catch (error) {
        console.error("Login API error:", error);
        return NextResponse.json(
            { success: false, message: "Internal server error" },
            { status: 500 }
        );
    }
}

