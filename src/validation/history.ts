import { registry } from '../openapi.js';

registry.registerPath({
  method: 'get',
  path: '/api/history',
  tags: ['History'],
  summary: 'Get history data',
  security: [{ bearerAuth: [] }, { cookieAuth: [] }],
  responses: {
    200: { description: 'History data retrieved successfully' },
    401: { description: 'Authentication required' },
  },
});
