import { getRecordsWithParams } from "@/lib/prismamethod";


export async function getservie() {
    try {
        const data = await getRecordsWithParams('services', {
            typeof: 'service',
        });

        return data;
    }
    catch (error) {
        console.error(error);
    }
}