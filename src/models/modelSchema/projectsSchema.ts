import { z } from 'zod';
import { usersWithRelationsSchema, usersPartialWithRelationsSchema, usersOptionalDefaultsWithRelationsSchema } from './usersSchema'
import type { usersWithRelations, usersPartialWithRelations, usersOptionalDefaultsWithRelations } from './usersSchema'
import { boardsWithRelationsSchema, boardsPartialWithRelationsSchema, boardsOptionalDefaultsWithRelationsSchema } from './boardsSchema'
import type { boardsWithRelations, boardsPartialWithRelations, boardsOptionalDefaultsWithRelations } from './boardsSchema'

/////////////////////////////////////////
// PROJECTS SCHEMA
/////////////////////////////////////////

export const projectsSchema = z.object({
  id: z.uuid(),
  name: z.string(),
  description: z.string().nullish(),
  status: z.string(),
  ownerId: z.string().nullish(),
  createdAt: z.coerce.date(),
  updatedAt: z.coerce.date(),
  deletedAt: z.coerce.date().nullish(),
})

export type projects = z.infer<typeof projectsSchema>

/////////////////////////////////////////
// PROJECTS PARTIAL SCHEMA
/////////////////////////////////////////

export const projectsPartialSchema = projectsSchema.partial()

export type projectsPartial = z.infer<typeof projectsPartialSchema>

/////////////////////////////////////////
// PROJECTS OPTIONAL DEFAULTS SCHEMA
/////////////////////////////////////////

export const projectsOptionalDefaultsSchema = projectsSchema.merge(z.object({
  id: z.uuid().optional(),
  status: z.string().optional(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
}))

export type projectsOptionalDefaults = z.infer<typeof projectsOptionalDefaultsSchema>

/////////////////////////////////////////
// PROJECTS RELATION SCHEMA
/////////////////////////////////////////

export type projectsRelations = {
  owner?: usersWithRelations | null;
  boards: boardsWithRelations[];
};

export type projectsWithRelations = z.infer<typeof projectsSchema> & projectsRelations

export const projectsWithRelationsSchema: z.ZodType<projectsWithRelations> = projectsSchema.merge(z.object({
  owner: z.lazy(() => usersWithRelationsSchema).nullish(),
  boards: z.lazy(() => boardsWithRelationsSchema).array(),
}))

/////////////////////////////////////////
// PROJECTS OPTIONAL DEFAULTS RELATION SCHEMA
/////////////////////////////////////////

export type projectsOptionalDefaultsRelations = {
  owner?: usersOptionalDefaultsWithRelations | null;
  boards: boardsOptionalDefaultsWithRelations[];
};

export type projectsOptionalDefaultsWithRelations = z.infer<typeof projectsOptionalDefaultsSchema> & projectsOptionalDefaultsRelations

export const projectsOptionalDefaultsWithRelationsSchema: z.ZodType<projectsOptionalDefaultsWithRelations> = projectsOptionalDefaultsSchema.merge(z.object({
  owner: z.lazy(() => usersOptionalDefaultsWithRelationsSchema).nullish(),
  boards: z.lazy(() => boardsOptionalDefaultsWithRelationsSchema).array(),
}))

/////////////////////////////////////////
// PROJECTS PARTIAL RELATION SCHEMA
/////////////////////////////////////////

export type projectsPartialRelations = {
  owner?: usersPartialWithRelations | null;
  boards?: boardsPartialWithRelations[];
};

export type projectsPartialWithRelations = z.infer<typeof projectsPartialSchema> & projectsPartialRelations

export const projectsPartialWithRelationsSchema: z.ZodType<projectsPartialWithRelations> = projectsPartialSchema.merge(z.object({
  owner: z.lazy(() => usersPartialWithRelationsSchema).nullish(),
  boards: z.lazy(() => boardsPartialWithRelationsSchema).array(),
})).partial()

export type projectsOptionalDefaultsWithPartialRelations = z.infer<typeof projectsOptionalDefaultsSchema> & projectsPartialRelations

export const projectsOptionalDefaultsWithPartialRelationsSchema: z.ZodType<projectsOptionalDefaultsWithPartialRelations> = projectsOptionalDefaultsSchema.merge(z.object({
  owner: z.lazy(() => usersPartialWithRelationsSchema).nullish(),
  boards: z.lazy(() => boardsPartialWithRelationsSchema).array(),
}).partial())

export type projectsWithPartialRelations = z.infer<typeof projectsSchema> & projectsPartialRelations

export const projectsWithPartialRelationsSchema: z.ZodType<projectsWithPartialRelations> = projectsSchema.merge(z.object({
  owner: z.lazy(() => usersPartialWithRelationsSchema).nullish(),
  boards: z.lazy(() => boardsPartialWithRelationsSchema).array(),
}).partial())

export default projectsSchema;
