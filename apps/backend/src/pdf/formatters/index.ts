import { createDevisPdfFormatter } from './createDevisPdf.formatter';

export const formattersMap: Record<string, (data: any) => any> = {
  createDevisPdf: createDevisPdfFormatter,
};
