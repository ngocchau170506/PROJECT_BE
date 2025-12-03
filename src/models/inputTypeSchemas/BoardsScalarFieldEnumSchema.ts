import { z } from 'zod';

export const BoardsScalarFieldEnumSchema = z.enum(['id','name','projectId','createdAt','updatedAt','deletedAt']);

export default BoardsScalarFieldEnumSchema;
