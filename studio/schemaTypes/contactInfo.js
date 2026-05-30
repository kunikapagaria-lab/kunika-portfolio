export default {
  name: 'contactInfo',
  title: 'Contact Info',
  type: 'document',
  fields: [
    {
      name: 'leadText',
      title: 'Lead Sentence',
      type: 'text',
      rows: 2,
      description: 'e.g. "Let\'s make something with a bit of paper under its fingernails."',
    },
    {
      name: 'availabilityNote',
      title: 'Availability Note',
      type: 'text',
      rows: 2,
      description: 'e.g. "Freelance slots open for Q3 2026. Fastest reply is by email."',
    },
    {
      name: 'links',
      title: 'Contact Links & Social',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'label',
              title: 'Label',
              type: 'string',
              description: 'Uppercase label, e.g. EMAIL, INSTAGRAM, LOCATION',
            },
            {
              name: 'value',
              title: 'Display Value',
              type: 'string',
              description: 'Text shown to the user',
            },
            {
              name: 'url',
              title: 'URL',
              type: 'url',
              description: 'Leave blank for plain text entries (e.g. location)',
              validation: (R) => R.uri({ allowRelative: false, scheme: ['http', 'https', 'mailto'] }),
            },
          ],
          preview: {
            select: { title: 'label', subtitle: 'value' },
          },
        },
      ],
    },
  ],
}
