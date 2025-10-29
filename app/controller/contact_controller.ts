import { postRecord } from "@/lib/prismamethod";


export async function postcontactinfo(name: string, email: string, phone: string, message: string) {
    try {
        const data = await postRecord('contactinfo' as any, {
            name: name,
            email: email,
            phone: phone,
            message: message,
        });

        return data;
    }
    catch (error) {
        console.error(error);
    }
}