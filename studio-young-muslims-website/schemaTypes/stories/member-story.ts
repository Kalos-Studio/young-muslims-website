import {defineArrayMember, defineField, defineType, type SanityDocument} from 'sanity'

const hasFullStory = (document?: SanityDocument) =>
  document?.fullStory === true ||
  (document?.fullStory == null &&
    Array.isArray(document?.narrative) &&
    document.narrative.some((paragraph) => typeof paragraph === 'string' && paragraph.trim()))

const isTeam = (variant: unknown) => variant === 'alumni'

const variantText = (
  name: string,
  title: string,
  team: boolean,
  type: 'string' | 'text',
  fullStoryOnly = false,
) =>
  defineField({
    name,
    title,
    type,
    hidden: ({document}) =>
      isTeam(document?.variant) !== team || (fullStoryOnly && !hasFullStory(document)),
    validation: (rule) =>
      rule.custom((value, {document}) =>
        isTeam(document?.variant) !== team ||
        (fullStoryOnly && !hasFullStory(document)) ||
        value?.trim()
          ? true
          : 'Required for this story type.',
      ),
  })

export const memberStory = defineType({
  name: 'memberStory',
  title: 'Member story',
  type: 'document',
  initialValue: {fullStory: false},
  fields: [
    defineField({
      name: 'variant',
      title: 'Story type',
      type: 'string',
      initialValue: 'story',
      options: {
        list: [
          {title: 'Community member (face gallery)', value: 'story'},
          {title: 'Young Muslims team (team cards)', value: 'alumni'},
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'name',
      title: 'Display name',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      options: {source: 'name', maxLength: 96},
      description:
        'Keep this URL slug stable after publishing. Use an existing story slug to replace that story.',
      validation: (rule) =>
        rule
          .required()
          .custom((value) =>
            !value?.current || /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value.current)
              ? true
              : 'Use lowercase letters, numbers, and hyphens only.',
          ),
    }),
    defineField({
      name: 'gender',
      title: 'Sister or brother',
      type: 'string',
      options: {
        list: [
          {title: 'Sister', value: 'sister'},
          {title: 'Brother', value: 'brother'},
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'city',
      title: 'YM city',
      type: 'string',
      description: 'Optional. Omit the YM prefix. Leave blank to show just the display name.',
      hidden: ({document}) => isTeam(document?.variant),
    }),
    variantText('role', 'Team role', true, 'string'),
    variantText('tag', 'NeighborNet (include the YM prefix)', true, 'string'),
    defineField({
      name: 'quote',
      title: 'Preview quote',
      type: 'text',
      validation: (rule) =>
        rule.required().custom((value) => !!value?.trim() || 'Enter a preview quote.'),
    }),
    defineField({
      name: 'heroImage',
      title: 'Preview photo (optional)',
      type: 'image',
      options: {hotspot: true},
      description:
        'Used for the story and preview. If left blank, the card photo is used. With neither photo, Sister uses the YMS logo and Brother uses YMB.',
      fields: [
        defineField({
          name: 'alt',
          title: 'Alternative text',
          type: 'string',
          validation: (rule) => rule.required(),
        }),
      ],
      validation: (rule) => rule.assetRequired(),
    }),
    defineField({
      name: 'listingImage',
      title: 'Gallery or team card photo',
      type: 'image',
      options: {hotspot: true},
      description:
        'Optional. Set the hotspot on the face. Without a preview photo, this image also appears on the story page.',
      validation: (rule) => rule.assetRequired(),
    }),
    defineField({
      name: 'fullStory',
      title: 'Include a full story',
      type: 'boolean',
      description:
        'Enable to add the headline and story text. A preview can be published on its own.',
    }),
    ...[
      {name: 'headlineFirst', title: 'Headline line 1'},
      {name: 'headlineLast', title: 'Headline line 2'},
    ].map(({name, title}) =>
      defineField({
        name,
        title,
        type: 'string',
        hidden: ({document}) => !hasFullStory(document),
        validation: (rule) =>
          rule.custom(
            (value, {document}) =>
              !hasFullStory(document) || !!value?.trim() || 'Enter a headline line.',
          ),
      }),
    ),
    defineField({
      name: 'narrative',
      title: 'Story paragraphs',
      type: 'array',
      of: [defineArrayMember({type: 'text', rows: 4})],
      hidden: ({document}) => !hasFullStory(document),
      validation: (rule) =>
        rule.custom(
          (value, {document}) =>
            !hasFullStory(document) ||
            !!value?.some((paragraph) => typeof paragraph === 'string' && paragraph.trim()) ||
            'Enter at least one story paragraph.',
        ),
    }),
    variantText('started', 'How they started', false, 'text', true),
    variantText('turningPoint', 'The turning point', false, 'text', true),
    variantText('now', 'Where they are now', false, 'text', true),
  ],
  preview: {select: {title: 'name', subtitle: 'quote', media: 'heroImage'}},
})
