import { getRecordsWithParams } from "@/lib/prismamethod";
import bcrypt from "bcryptjs";

export async function authenticateUser(email: string, password: string) {
    try {
        // Find user by email
        const users = await getRecordsWithParams('users' as any, {
            email: email,
        });

        if (!users || users.length === 0) {
            return { success: false, message: "Invalid email or password" };
        }

        const user = users[0];

        // Verify password
        const isPasswordValid = await bcrypt.compare(password, user.password);

        if (!isPasswordValid) {
            return { success: false, message: "Invalid email or password" };
        }

        // Return user data without password
        const { password: _, ...userWithoutPassword } = user;
        return { success: true, user: userWithoutPassword };
    } catch (error) {
        console.error("Login error:", error);
        return { success: false, message: "An error occurred during login" };
    }
}

