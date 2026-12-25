import {defineField, defineType} from 'sanity'

const photo = (name: string, title: string, description: string) =>
  defineField({
    name,
    title,
    description,
    type: 'image',
    options: {hotspot: true},
    fields: [
      defineField({
        name: 'alt',
        title: 'Alternative text',
        type: 'string',
        validation: (rule) =>
          rule
            .required()
            .custom((value) =>
              value?.trim() ? true : 'Describe the photo for screen reader users.',
            ),
      }),
    ],
    validation: (rule) => rule.assetRequired(),
  })

export const storiesPage = defineType({
  name: 'storiesPage',
  title: 'Stories page',
  type: 'document',
  description:
    'Edit /stories. Empty fields use the website defaults. Edit gallery profiles under Community stories and leadership profiles under Member story.',
  groups: [
    {name: 'hero', title: 'Hero', default: true},
    {name: 'gallery', title: 'Gallery'},
    {name: 'team', title: 'Team'},
    {name: 'closing', title: 'Closing section'},
    {name: 'seo', title: 'Search metadata'},
  ],
  fields: [
    defineField({name: 'heroHeading', type: 'string', group: 'hero'}),
    defineField({name: 'heroSubtitle', type: 'string', group: 'hero'}),
    {
      ...photo(
        'heroImage',
        'Hero photo',
        'Set the hotspot to guide the desktop, tablet, and mobile crops.',
      ),
      group: 'hero',
    },
    defineField({
      name: 'galleryHeadingFirst',
      title: 'Gallery heading (first part)',
      type: 'string',
      group: 'gallery',
    }),
    defineField({
      name: 'galleryHeadingSecond',
      title: 'Gallery heading (second part)',
      type: 'string',
      group: 'gallery',
    }),
    defineField({name: 'galleryDescription', type: 'text', rows: 3, group: 'gallery'}),
    defineField({name: 'teamHeading', type: 'string', group: 'team'}),
    defineField({name: 'teamDescription', type: 'text', rows: 3, group: 'team'}),
    {
      ...photo(
        'closingImage',
        'Closing photo',
        'Set the hotspot to keep the subject visible in the closing section.',
      ),
      group: 'closing',
    },
    defineField({name: 'seoTitle', title: 'Page title', type: 'string', group: 'seo'}),
    defineField({
      name: 'seoDescription',
      title: 'Page description',
      type: 'text',
      rows: 3,
      group: 'seo',
    }),
  ],
  preview: {prepare: () => ({title: 'Stories page', subtitle: '/stories'})},
})
