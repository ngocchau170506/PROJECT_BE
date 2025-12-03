import type { Prisma } from './path/to/prisma/client';

import { z } from 'zod';
import { SortOrderSchema } from './SortOrderSchema';
import { SortOrderInputSchema } from './SortOrderInputSchema';
import { boardsCountOrderByAggregateInputSchema } from './boardsCountOrderByAggregateInputSchema';
import { boardsMaxOrderByAggregateInputSchema } from './boardsMaxOrderByAggregateInputSchema';
import { boardsMinOrderByAggregateInputSchema } from './boardsMinOrderByAggregateInputSchema';

export const boardsOrderByWithAggregationInputSchema: z.ZodType<Prisma.boardsOrderByWithAggregationInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  name: z.lazy(() => SortOrderSchema).optional(),
  projectId: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
  updatedAt: z.lazy(() => SortOrderSchema).optional(),
  deletedAt: z.union([ z.lazy(() => SortOrderSchema), z.lazy(() => SortOrderInputSchema) ]).optional(),
  _count: z.lazy(() => boardsCountOrderByAggregateInputSchema).optional(),
  _max: z.lazy(() => boardsMaxOrderByAggregateInputSchema).optional(),
  _min: z.lazy(() => boardsMinOrderByAggregateInputSchema).optional(),
});

export default boardsOrderByWithAggregationInputSchema;
