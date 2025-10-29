'use server'

import { prisma } from '@/lib/prisma'

// Generic CRUD function: accepts table/model name and an operation plus dynamic args
type TableName = keyof typeof prisma;

export async function crudOperation(
    operation: 'create' | 'findMany' | 'findUnique' | 'update' | 'delete',
    tableName: TableName,
    args: any = {}
) {
    // @ts-ignore
    return await prisma[tableName][operation](args);
}


export async function createRecord(tableName: TableName, data: any) {
    return await crudOperation('create', tableName, { data });
}

export async function getRecords(tableName: TableName, order: any = { created_at: 'desc' }) {
    return await crudOperation('findMany', tableName, { orderBy: order });
}

export async function getRecordsWithParams(tableName: TableName, params: any, order: any = { created_at: 'desc' }) {
    return await crudOperation('findMany', tableName, { where: params, orderBy: order });
}
export async function postRecord(tableName: TableName, params: any) {
    return await crudOperation('create', tableName, { data: params });
}
