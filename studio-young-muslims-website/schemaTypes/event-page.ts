import {defineArrayMember, defineField, defineType, type DocumentActionComponent} from 'sanity'

export const CopyEventLink: DocumentActionComponent = ({published}) => {
  return {
    label: 'Copy event link',
    disabled: !published,
    onHandle: async () => {
      if (!published) return
      const origin = process.env.SANITY_STUDIO_SITE_ORIGIN || 'https://youngmuslims.com'
      const slug = published.slug as {current?: string} | undefined
      const url = new URL(`/e/${slug?.current || published._id}`, origin).href
      try {
        await navigator.clipboard.writeText(url)
        window.alert('Event link copied')
      } catch {
        window.prompt('Copy the event link', url)
      }
    },
  }
}

export const eventPage = defineType({
  name: 'eventPage',
  title: 'Event page',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      description:
        'Unlisted. Anyone with the link can view this page. After publishing, use Copy event link in the document actions.',
    }),
    defineField({
      name: 'slug',
      title: 'Event URL',
      type: 'slug',
      options: {source: 'title', maxLength: 96},
      description:
        'Click Generate for a link like /e/southeast-rtr. Keep it unchanged once shared. Add a year if the name is already taken. Unlisted links can be guessed.',
      validation: (rule) =>
        rule.custom((value) => {
          const slug = value?.current
          if (!slug) return true
          if (slug.length > 96 || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug))
            return 'Use up to 96 lowercase letters, numbers and single hyphens.'
          return true
        }),
    }),
    defineField({
      name: 'photo',
      type: 'image',
      fields: [
        defineField({
          name: 'alt',
          title: 'Photo description for screen readers',
          type: 'string',
        }),
      ],
    }),
    defineField({
      name: 'photoSize',
      title: 'Photo width',
      type: 'string',
      options: {
        layout: 'radio',
        list: [
          {title: 'Small (50%)', value: 'small'},
          {title: 'Medium (75%)', value: 'medium'},
          {title: 'Full width (default)', value: 'full'},
        ],
      },
      description: 'The photo stays centered and keeps its proportions.',
    }),
    defineField({
      name: 'details',
      title: 'Description',
      type: 'array',
      description:
        'Use headings, lists, bold, italics and links. This replaces the original plain text on the page.',
      of: [
        defineArrayMember({
          type: 'block',
          styles: [
            {title: 'Paragraph', value: 'normal'},
            {title: 'Heading', value: 'h2'},
            {title: 'Subheading', value: 'h3'},
          ],
          lists: [
            {title: 'Bulleted list', value: 'bullet'},
            {title: 'Numbered list', value: 'number'},
          ],
          marks: {
            decorators: [
              {title: 'Bold', value: 'strong'},
              {title: 'Italic', value: 'em'},
            ],
            annotations: [
              defineArrayMember({
                name: 'link',
                type: 'object',
                fields: [
                  defineField({
                    name: 'href',
                    title: 'URL',
                    type: 'url',
                    validation: (r) => r.uri({scheme: ['http', 'https', 'mailto']}),
                  }),
                ],
              }),
            ],
          },
        }),
      ],
    }),
    defineField({
      name: 'description',
      title: 'Original plain text',
      hidden: ({value}) => !value,
      type: 'text',
      description:
        'Shown when the formatted description is empty. Copy this into Description to format it.',
    }),
    defineField({
      name: 'formUrl',
      title: 'Google Forms responder URL',
      type: 'url',
      description:
        'Publish the form and paste its full docs.google.com/forms/d/e/…/viewform link. Open shortened links first.',
      validation: (r) =>
        r.custom(
          (value) =>
            !value ||
            /^https:\/\/docs\.google\.com\/forms\/d\/e\/[\w-]+\/viewform(?:[?#].*)?$/.test(value) ||
            'Use the full Google Forms responder link.',
        ),
    }),
    defineField({
      name: 'deadline',
      title: 'Registration deadline',
      type: 'datetime',
      description:
        'Leave blank to keep registration open. Check the time zone. Schedule the same closing time in Google Forms to stop direct submissions. The website hides the form at this time.',
    }),
    defineField({
      name: 'closed',
      type: 'boolean',
      title: 'Close registration early',
      initialValue: false,
      description: 'Also stop accepting responses in Google Forms.',
    }),
    defineField({
      name: 'closedMessage',
      type: 'text',
      title: 'Optional message below “Registration is closed”',
    }),
  ],
  preview: {
    select: {title: 'title', slug: 'slug.current', media: 'photo'},
    prepare: ({title, slug, media}) => ({title: title || slug || 'Untitled event', media}),
  },
})
