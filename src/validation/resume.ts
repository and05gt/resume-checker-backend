import { isValidObjectId } from 'mongoose';
import { z } from 'zod';
import { registry } from '../openapi.js';

export const createResumeSchema = registry.register(
  'CreateResume',
  z.object({
    file: z
      .custom<Express.Multer.File>()
      .openapi({ type: 'string', format: 'binary' }),
    title: z.string().optional(),
  })
);

export const resumeSchema = registry.register(
  'Resume',
  z.object({
    basics: z.object({
      name: z.string().default(''),
      title: z.string().default(''),
      location: z.string().default(''),
      email: z.string().default(''),
      phone: z.string().default(''),
      links: z
        .array(z.object({ label: z.string(), url: z.string() }))
        .default([]),
    }),
    summary: z.string().default(''),
    experience: z
      .array(
        z.object({
          company: z.string().default(''),
          role: z.string().default(''),
          location: z.string().default(''),
          period: z.string().default(''),
          bullets: z.array(z.string()).default([]),
        })
      )
      .default([]),
    education: z
      .array(
        z.object({
          degree: z.string().default(''),
          school: z.string().default(''),
          location: z.string().default(''),
          period: z.string().default(''),
          details: z.string().default(''),
        })
      )
      .default([]),
    skills: z.array(z.string()).default([]),
    projects: z
      .array(
        z.object({
          name: z.string().default(''),
          description: z.string().default(''),
          tech: z.array(z.string()).default([]),
          links: z
            .array(z.object({ label: z.string(), url: z.string() }))
            .default([]),
        })
      )
      .default([]),
    certifications: z
      .array(
        z.object({
          name: z.string().default(''),
          issuer: z.string().default(''),
          year: z.string().default(''),
        })
      )
      .default([]),
    languages: z.array(z.string()).default([]),
    interests: z.array(z.string()).default([]),
  })
);

export const analysisSchema = registry.register(
  'Analysis',
  z.object({
    atsScore: z.number().min(0).max(100),
    scoreBreakdown: z.object({
      keywords: z.number().min(0).max(25),
      formatting: z.number().min(0).max(25),
      impact: z.number().min(0).max(25),
      clarity: z.number().min(0).max(25),
    }),
    issues: z
      .array(
        z.object({
          title: z.string(),
          severity: z.enum(['low', 'medium', 'high']),
          explanation: z.string(),
          fix: z.string(),
        })
      )
      .min(1),
    strengths: z
      .array(
        z.object({
          title: z.string(),
          evidence: z.string(),
        })
      )
      .min(1),
    bulletRewrites: z
      .array(
        z.object({
          section: z.string(),
          original: z.string(),
          rewritten: z.string(),
          rationale: z.string(),
        })
      )
      .default([]),
    keywordsPresent: z.array(z.string()).default([]),
    keywordsMissing: z.array(z.string()).default([]),
    summary: z.string(),
  })
);

const objectIdSchema = registry.register(
  'ObjectId',
  z.string().refine(v => isValidObjectId(v), { message: 'Invalid Id' })
);

export const idParam = registry.register(
  'IdParam',
  z.object({ id: objectIdSchema })
);

export const versionIdParam = registry.register(
  'VersionIdParam',
  z.object({
    id: objectIdSchema,
    versionId: objectIdSchema,
  })
);

export const analyzeBody = registry.register(
  'AnalyzeBody',
  z.object({
    versionId: objectIdSchema.optional(),
    targetRole: z.string().trim().max(120).optional(),
  })
);

export const rewriteBody = registry.register(
  'RewriteBody',
  z.object({
    analysisId: objectIdSchema,
    rewriteIds: z.array(objectIdSchema).optional(),
    label: z.string().trim().max(40).optional(),
  })
);

export const diffQuery = registry.register(
  'DiffQuery',
  z.object({
    from: objectIdSchema,
    to: objectIdSchema,
    mode: z.enum(['words', 'lines']).optional(),
  })
);

registry.registerPath({
  method: 'post',
  path: '/api/resumes',
  tags: ['Resumes'],
  summary: 'Upload PDF and create resume',
  security: [{ bearerAuth: [] }, { cookieAuth: [] }],
  request: {
    body: {
      required: true,
      content: {
        'multipart/form-data': { schema: createResumeSchema },
      },
    },
  },
  responses: {
    201: { description: 'Resume and version V1 created successfully' },
    400: { description: 'No file uploaded' },
    401: { description: 'Authentication required' },
  },
});

registry.registerPath({
  method: 'get',
  path: '/api/resumes',
  tags: ['Resumes'],
  summary: 'Get all resumes',
  security: [{ bearerAuth: [] }, { cookieAuth: [] }],
  responses: {
    200: { description: 'Resumes retrieved successfully' },
    401: { description: 'Authentication required' },
  },
});

registry.registerPath({
  method: 'get',
  path: '/api/resumes/{id}',
  tags: ['Resumes'],
  summary: 'Get resume by ID',
  security: [{ bearerAuth: [] }, { cookieAuth: [] }],
  request: {
    params: idParam,
  },
  responses: {
    200: { description: 'Resume retrieved successfully' },
    401: { description: 'Authentication required' },
    404: { description: 'Resume not found' },
  },
});

registry.registerPath({
  method: 'get',
  path: '/api/resumes/{id}/versions/{versionId}',
  tags: ['Resumes'],
  summary: 'Get version resume',
  security: [{ bearerAuth: [] }, { cookieAuth: [] }],
  request: {
    params: versionIdParam,
  },
  responses: {
    200: { description: 'Version resume retrieved successfully' },
    401: { description: 'Authentication required' },
    404: { description: 'Version resume not found' },
  },
});

registry.registerPath({
  method: 'delete',
  path: '/api/resumes/{id}',
  tags: ['Resumes'],
  summary: 'Delete resume',
  security: [{ bearerAuth: [] }, { cookieAuth: [] }],
  request: {
    params: idParam,
  },
  responses: {
    200: { description: 'Resume deleted successfully' },
    401: { description: 'Authentication required' },
    404: { description: 'Resume not found' },
  },
});

registry.registerPath({
  method: 'post',
  path: '/api/resumes/{id}/analyze',
  tags: ['Resumes'],
  summary: 'Analyze resume',
  security: [{ bearerAuth: [] }, { cookieAuth: [] }],
  request: {
    params: idParam,
    body: {
      content: {
        'application/json': { schema: analyzeBody },
      },
    },
  },
  responses: {
    200: { description: 'Resume analyzed successfully' },
    401: { description: 'Authentication required' },
    404: { description: 'Resume not found' },
  },
});

registry.registerPath({
  method: 'get',
  path: '/api/resumes/{id}/analyses',
  tags: ['Resumes'],
  summary: 'Get analyses',
  security: [{ bearerAuth: [] }, { cookieAuth: [] }],
  request: {
    params: idParam,
  },
  responses: {
    200: { description: 'Analyses retrieved successfully' },
    401: { description: 'Authentication required' },
    404: { description: 'Analyses not found' },
  },
});

registry.registerPath({
  method: 'get',
  path: '/api/resumes/{id}/versions/{versionId}/analysis',
  tags: ['Resumes'],
  summary: 'Get analysis version',
  security: [{ bearerAuth: [] }, { cookieAuth: [] }],
  request: {
    params: versionIdParam,
  },
  responses: {
    200: { description: 'Analysis version retrieved successfully' },
    401: { description: 'Authentication required' },
    404: { description: 'Analyses not found' },
  },
});

registry.registerPath({
  method: 'post',
  path: '/api/resumes/{id}/rewrite',
  tags: ['Resumes'],
  summary: 'Rewrite resume',
  security: [{ bearerAuth: [] }, { cookieAuth: [] }],
  request: {
    params: idParam,
    body: {
      content: {
        'application/json': { schema: rewriteBody },
      },
    },
  },
  responses: {
    200: { description: 'Resume rewritten successfully' },
    400: { description: 'No rewrites selected to apply' },
    401: { description: 'Authentication required' },
    404: { description: 'Analysis not found' },
  },
});

registry.registerPath({
  method: 'get',
  path: '/api/resumes/{id}/diff',
  tags: ['Resumes'],
  summary: 'Diff resume',
  security: [{ bearerAuth: [] }, { cookieAuth: [] }],
  request: {
    params: idParam,
    query: diffQuery,
  },
  responses: {
    200: { description: 'Diff resume retrieved successfully' },
    400: {
      description: 'Query parameters "from" and "to" version IDs are required',
    },
    401: { description: 'Authentication required' },
    404: { description: 'Resume not found' },
  },
});
