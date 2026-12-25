import {defineField, defineType, type DocumentActionComponent} from 'sanity'

export const CopyEventLink: DocumentActionComponent = ({published}) => {
  return {
    label: 'Copy event link',
    disabled: !published,
    onHandle: async () => {
      if (!published) return
      const url = `https://youngmuslims.com/e/${published._id}`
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
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'photo',
      type: 'image',
      validation: (r) => r.required(),
      fields: [
        defineField({
          name: 'alt',
          title: 'Photo description for screen readers',
          type: 'string',
          validation: (r) => r.required(),
        }),
      ],
    }),
    defineField({
      name: 'description',
      type: 'text',
      description: 'Include any essential details shown on the flyer.',
    }),
    defineField({
      name: 'formUrl',
      title: 'Google Forms responder URL',
      type: 'url',
      description:
        'Publish the form and paste its full docs.google.com/forms/d/e/…/viewform link. Open shortened links first.',
      validation: (r) =>
        r
          .required()
          .custom(
            (value) =>
              !value ||
              /^https:\/\/docs\.google\.com\/forms\/d\/e\/[\w-]+\/viewform(?:[?#].*)?$/.test(
                value,
              ) ||
              'Use the full Google Forms responder link.',
          ),
    }),
    defineField({
      name: 'deadline',
      title: 'Registration deadline',
      type: 'datetime',
      validation: (r) => r.required(),
      description:
        'Check the time zone. Schedule the same closing time in Google Forms to stop direct submissions. The website hides the form at this time.',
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
  preview: {select: {title: 'title', media: 'photo'}},
})
