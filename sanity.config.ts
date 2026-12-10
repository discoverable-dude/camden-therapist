'use client'
import { defineConfig } from 'sanity'
import { presentationTool } from 'sanity/presentation'
import { structureTool } from 'sanity/structure'
import { visionTool } from '@sanity/vision'
import { apiVersion, dataset, projectId } from './sanity/env'
import { schemaTypes } from './sanity/schemas/documents'
import { resolve } from './sanity/presentation'
import { NO_CREATE_TYPES, SINGLETON_TYPES, structure } from './sanity/structure'

export default defineConfig({
  name: 'camden-therapist',
  title: 'Camden Therapist',
  basePath: '/studio',
  projectId: projectId || 'missing-project-id',
  dataset,
  schema: {
    types: schemaTypes,
    // Pages are fixed documents: hide "create new" for them.
    templates: (templates) => templates.filter(({ schemaType }) => !SINGLETON_TYPES.has(schemaType) && !NO_CREATE_TYPES.has(schemaType)),
  },
  document: {
    actions: (actions, { schemaType }) =>
      SINGLETON_TYPES.has(schemaType)
        ? actions.filter(({ action }) => action && ['publish', 'discardChanges', 'restore'].includes(action))
        : NO_CREATE_TYPES.has(schemaType)
          ? actions.filter(({ action }) => action && ['publish', 'discardChanges', 'delete'].includes(action))
          : actions,
  },
  plugins: [
    presentationTool({
      title: 'Visual editor',
      resolve,
      previewUrl: { previewMode: { enable: '/api/draft-mode/enable' } },
    }),
    structureTool({ structure }),
    visionTool({ defaultApiVersion: apiVersion }),
  ],
})
