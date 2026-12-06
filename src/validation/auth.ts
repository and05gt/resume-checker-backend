import { z } from 'zod';
import { registry } from '../openapi.js';

export const registerSchema = registry.register(
  'Register',
  z.object({
    name: z.string().trim().min(1).max(80),
    email: z.email().trim().toLowerCase(),
    password: z.string().min(8).max(128),
  })
);

export const loginSchema = registry.register(
  'Login',
  z.object({
    email: z.email().trim().toLowerCase(),
    password: z.string().min(8).max(128),
  })
);

export const profileSchema = registry.register(
  'Profile',
  z.object({
    name: z.string().trim().min(1).max(80),
  })
);

export const passwordSchema = registry.register(
  'Password',
  z.object({
    currentPassword: z.string().min(8).max(128),
    newPassword: z.string().min(8).max(128),
  })
);

registry.registerPath({
  method: 'post',
  path: '/api/auth/register',
  tags: ['Auth'],
  summary: 'Register a new user',
  request: {
    body: {
      content: {
        'application/json': { schema: registerSchema },
      },
    },
  },
  responses: {
    201: { description: 'User registered successfully' },
    400: { description: 'Validation error' },
    409: { description: 'Email already registered' },
  },
});

registry.registerPath({
  method: 'post',
  path: '/api/auth/login',
  tags: ['Auth'],
  summary: 'Login user',
  request: {
    body: {
      content: {
        'application/json': { schema: loginSchema },
      },
    },
  },
  responses: {
    200: { description: 'Login successful' },
    400: { description: 'Validation error' },
    401: { description: 'Invalid credentials' },
  },
});

registry.registerPath({
  method: 'post',
  path: '/api/auth/logout',
  tags: ['Auth'],
  summary: 'Logout user and clear authentication cookie',
  responses: {
    200: { description: 'Successfully logged out and cleared session cookie' },
  },
});

registry.registerPath({
  method: 'get',
  path: '/api/auth/me',
  tags: ['Auth'],
  summary: 'Get current authenticated user',
  security: [{ bearerAuth: [] }, { cookieAuth: [] }],
  responses: {
    200: { description: 'Authenticated user retrieved successfully' },
    401: {
      description:
        'Authentication required: no token provided, invalid token, or user no longer exists',
    },
  },
});

registry.registerPath({
  method: 'patch',
  path: '/api/auth/profile',
  tags: ['Auth'],
  summary: 'Update current user name',
  security: [{ bearerAuth: [] }, { cookieAuth: [] }],
  request: {
    body: {
      content: {
        'application/json': { schema: profileSchema },
      },
    },
  },
  responses: {
    200: { description: 'Current user name updated successfully' },
    400: { description: 'Validation error' },
    401: { description: 'Session no longer valid' },
  },
});

registry.registerPath({
  method: 'patch',
  path: '/api/auth/password',
  tags: ['Auth'],
  summary: 'Update password',
  security: [{ bearerAuth: [] }, { cookieAuth: [] }],
  request: {
    body: {
      content: {
        'application/json': { schema: passwordSchema },
      },
    },
  },
  responses: {
    200: { description: 'User password updated successfully' },
    400: { description: 'Validation error' },
    401: { description: 'Session no longer valid' },
  },
});
