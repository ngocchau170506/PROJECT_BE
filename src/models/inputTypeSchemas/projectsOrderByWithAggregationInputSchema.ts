import type { Prisma } from './path/to/prisma/client';

import { z } from 'zod';
import { SortOrderSchema } from './SortOrderSchema';
import { SortOrderInputSchema } from './SortOrderInputSchema';
import { projectsCountOrderByAggregateInputSchema } from './projectsCountOrderByAggregateInputSchema';
import { projectsMaxOrderByAggregateInputSchema } from './projectsMaxOrderByAggregateInputSchema';
import { projectsMinOrderByAggregateInputSchema } from './projectsMinOrderByAggregateInputSchema';

export const projectsOrderByWithAggregationInputSchema: z.ZodType<Prisma.projectsOrderByWithAggregationInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  name: z.lazy(() => SortOrderSchema).optional(),
  description: z.union([ z.lazy(() => SortOrderSchema), z.lazy(() => SortOrderInputSchema) ]).optional(),
  status: z.lazy(() => SortOrderSchema).optional(),
  ownerId: z.union([ z.lazy(() => SortOrderSchema), z.lazy(() => SortOrderInputSchema) ]).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
  updatedAt: z.lazy(() => SortOrderSchema).optional(),
  deletedAt: z.union([ z.lazy(() => SortOrderSchema), z.lazy(() => SortOrderInputSchema) ]).optional(),
  _count: z.lazy(() => projectsCountOrderByAggregateInputSchema).optional(),
  _max: z.lazy(() => projectsMaxOrderByAggregateInputSchema).optional(),
  _min: z.lazy(() => projectsMinOrderByAggregateInputSchema).optional(),
});

export default projectsOrderByWithAggregationInputSchema;
