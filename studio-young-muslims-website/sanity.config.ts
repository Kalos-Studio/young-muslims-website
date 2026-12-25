import {CopyEventLink} from './schemaTypes/event-page'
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
              .child(
                S.list()
                  .title('Stories page')
                  .items([
                    S.listItem()
                      .title('Community stories')
                      .id('communityStories')
                      .child(
                        S.documentList()
                          .title('Community stories')
                          .schemaType('memberStory')
                          .apiVersion('2025-02-19')
                          .filter('_type == "memberStory" && variant == "story"')
                          .initialValueTemplates([S.initialValueTemplateItem('communityStory')]),
                      ),
                    S.listItem()
                      .title('Page settings')
                      .id('pageSettings')
                      .child(S.document().schemaType('storiesPage').documentId('storiesPage')),
                  ]),
              ),
            S.listItem()
              .title('Member story')
              .id('memberStory')
              .child(
                S.documentList()
                  .title('Leadership stories')
                  .schemaType('memberStory')
                  .apiVersion('2025-02-19')
                  .filter('_type == "memberStory" && variant == "alumni"')
                  .initialValueTemplates([S.initialValueTemplateItem('leadershipStory')]),
              ),
            S.documentTypeListItem('eventPage').title('Event Pages'),
            ...S.documentTypeListItems().filter(
              (item) =>
                item.getId() !== 'eventPage' &&
                item.getId() !== 'storiesPage' &&
                item.getId() !== 'memberStory',
            ),
          ]),
    }),
    visionTool(),
  ],

  document: {
    actions: (actions, {schemaType}) =>
      schemaType === 'eventPage'
        ? [...actions, CopyEventLink]
        : schemaType === 'storiesPage'
          ? actions.filter(({action}) => action !== 'duplicate')
          : actions,
  },

  schema: {
    types: schemaTypes,
    templates: (templates) => [
      ...templates.filter(
        ({schemaType}) => schemaType !== 'storiesPage' && schemaType !== 'memberStory',
      ),
      {
        id: 'communityStory',
        title: 'Community story',
        schemaType: 'memberStory',
        value: {variant: 'story', fullStory: false},
      },
      {
        id: 'leadershipStory',
        title: 'Leadership story',
        schemaType: 'memberStory',
        value: {variant: 'alumni', fullStory: false},
      },
    ],
  },
})
