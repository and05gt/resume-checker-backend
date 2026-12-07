import { registry } from '../openapi.js';

registry.registerPath({
  method: 'get',
  path: '/api/insights',
  tags: ['Insights'],
  summary: 'Get insights data',
  security: [{ bearerAuth: [] }, { cookieAuth: [] }],
  responses: {
    200: { description: 'Insights data retrieved successfully' },
    401: { description: 'Authentication required' },
  },
});
