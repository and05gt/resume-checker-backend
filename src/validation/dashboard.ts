import { registry } from '../openapi.js';

registry.registerPath({
  method: 'get',
  path: '/api/dashboard',
  tags: ['Dashboard'],
  summary: 'Get dashboard data',
  security: [{ bearerAuth: [] }, { cookieAuth: [] }],
  responses: {
    200: { description: 'Dashboard data retrieved successfully' },
    401: { description: 'Authentication required' },
  },
});
