import { registry } from '../openapi.js';

registry.registerPath({
  method: 'get',
  path: '/api/versions',
  tags: ['Versions'],
  summary: 'Get versions data',
  security: [{ bearerAuth: [] }, { cookieAuth: [] }],
  responses: {
    200: { description: 'Versions data retrieved successfully' },
    401: { description: 'Authentication required' },
  },
});
