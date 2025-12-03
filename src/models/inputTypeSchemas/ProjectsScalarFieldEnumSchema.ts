import { z } from 'zod';

export const ProjectsScalarFieldEnumSchema = z.enum(['id','name','description','status','ownerId','createdAt','updatedAt','deletedAt']);

export default ProjectsScalarFieldEnumSchema;
