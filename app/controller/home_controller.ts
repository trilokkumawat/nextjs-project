import { getRecordsWithParams } from "@/lib/prismamethod";


export async function getHome() {
    try {
        const data = await getRecordsWithParams('services', {
            typeof: 'home',
        });

        return data;
    }
    catch (error) {
        console.error(error);
    }
}