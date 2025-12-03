import { z } from 'zod';
import { projectsWithRelationsSchema, projectsPartialWithRelationsSchema, projectsOptionalDefaultsWithRelationsSchema } from './projectsSchema'
import type { projectsWithRelations, projectsPartialWithRelations, projectsOptionalDefaultsWithRelations } from './projectsSchema'

/////////////////////////////////////////
// BOARDS SCHEMA
/////////////////////////////////////////

export const boardsSchema = z.object({
  id: z.uuid(),
  name: z.string(),
  projectId: z.string(),
  createdAt: z.coerce.date(),
  updatedAt: z.coerce.date(),
  deletedAt: z.coerce.date().nullish(),
})

export type boards = z.infer<typeof boardsSchema>

/////////////////////////////////////////
// BOARDS PARTIAL SCHEMA
/////////////////////////////////////////

export const boardsPartialSchema = boardsSchema.partial()

export type boardsPartial = z.infer<typeof boardsPartialSchema>

/////////////////////////////////////////
// BOARDS OPTIONAL DEFAULTS SCHEMA
/////////////////////////////////////////

export const boardsOptionalDefaultsSchema = boardsSchema.merge(z.object({
  id: z.uuid().optional(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional(),
}))

export type boardsOptionalDefaults = z.infer<typeof boardsOptionalDefaultsSchema>

/////////////////////////////////////////
// BOARDS RELATION SCHEMA
/////////////////////////////////////////

export type boardsRelations = {
  project: projectsWithRelations;
};

export type boardsWithRelations = z.infer<typeof boardsSchema> & boardsRelations

export const boardsWithRelationsSchema: z.ZodType<boardsWithRelations> = boardsSchema.merge(z.object({
  project: z.lazy(() => projectsWithRelationsSchema),
}))

/////////////////////////////////////////
// BOARDS OPTIONAL DEFAULTS RELATION SCHEMA
/////////////////////////////////////////

export type boardsOptionalDefaultsRelations = {
  project: projectsOptionalDefaultsWithRelations;
};

export type boardsOptionalDefaultsWithRelations = z.infer<typeof boardsOptionalDefaultsSchema> & boardsOptionalDefaultsRelations

export const boardsOptionalDefaultsWithRelationsSchema: z.ZodType<boardsOptionalDefaultsWithRelations> = boardsOptionalDefaultsSchema.merge(z.object({
  project: z.lazy(() => projectsOptionalDefaultsWithRelationsSchema),
}))

/////////////////////////////////////////
// BOARDS PARTIAL RELATION SCHEMA
/////////////////////////////////////////

export type boardsPartialRelations = {
  project?: projectsPartialWithRelations;
};

export type boardsPartialWithRelations = z.infer<typeof boardsPartialSchema> & boardsPartialRelations

export const boardsPartialWithRelationsSchema: z.ZodType<boardsPartialWithRelations> = boardsPartialSchema.merge(z.object({
  project: z.lazy(() => projectsPartialWithRelationsSchema),
})).partial()

export type boardsOptionalDefaultsWithPartialRelations = z.infer<typeof boardsOptionalDefaultsSchema> & boardsPartialRelations

export const boardsOptionalDefaultsWithPartialRelationsSchema: z.ZodType<boardsOptionalDefaultsWithPartialRelations> = boardsOptionalDefaultsSchema.merge(z.object({
  project: z.lazy(() => projectsPartialWithRelationsSchema),
}).partial())

export type boardsWithPartialRelations = z.infer<typeof boardsSchema> & boardsPartialRelations

export const boardsWithPartialRelationsSchema: z.ZodType<boardsWithPartialRelations> = boardsSchema.merge(z.object({
  project: z.lazy(() => projectsPartialWithRelationsSchema),
}).partial())

export default boardsSchema;
