import { getRecordsWithParams } from "@/lib/prismamethod";


export async function getaboutus() {
    try {
        const data = await getRecordsWithParams('crm' as any, {
            typeof: 'ourstory',
        });

        return data;
    }
    catch (error) {
        console.error(error);
    }
}

export async function getaboutourvalue() {
    try {
        const data = await getRecordsWithParams('services' as any, {
            typeof: 'ourvalue',
        });

        return data;
    }
    catch (error) {
        console.error(error);
    }
}