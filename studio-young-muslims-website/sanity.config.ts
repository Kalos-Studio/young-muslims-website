import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {schemaTypes} from './schemaTypes'
import {projectId, dataset} from './env'

export default defineConfig({
  name: 'default',
  title: 'Young Muslims Website',

  projectId,
  dataset,

  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Content')
          .items([
            S.listItem()
              .title('Stories page')
              .id('storiesPage')
              .child(S.document().schemaType('storiesPage').documentId('storiesPage')),
            ...S.documentTypeListItems().filter((item) => item.getId() !== 'storiesPage'),
          ]),
    }),
    visionTool(),
  ],

  document: {
    actions: (actions, {schemaType}) =>
      schemaType === 'storiesPage' ? actions.filter(({action}) => action !== 'duplicate') : actions,
  },

  schema: {
    types: schemaTypes,
    templates: (templates) => templates.filter(({schemaType}) => schemaType !== 'storiesPage'),
  },
})
