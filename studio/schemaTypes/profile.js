export default {
  name: 'profile',
  title: 'Profile (About Me)',
  type: 'document',
  fields: [
    {
      name: 'profileImage',
      title: 'Profile Photo',
      type: 'image',
      options: { hotspot: true },
    },
    {
      name: 'skillGroups',
      title: 'Skills',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'category',
              title: 'Category',
              type: 'string',
              options: {
                list: [
                  { title: 'Technical', value: 'technical' },
                  { title: 'Tools & Technologies', value: 'tools' },
                  { title: 'Soft Skills', value: 'soft' },
                  { title: 'Languages', value: 'languages' },
                ],
                layout: 'dropdown',
              },
            },
            {
              name: 'items',
              title: 'Skills',
              type: 'array',
              of: [{ type: 'string' }],
            },
          ],
          preview: {
            select: { title: 'category', subtitle: 'items' },
            prepare({ title, subtitle }) {
              const labels = {
                technical: 'Technical',
                tools: 'Tools & Technologies',
                soft: 'Soft Skills',
                languages: 'Languages',
              }
              return { title: labels[title] || title, subtitle: (subtitle || []).join(', ') }
            },
          },
        },
      ],
    },
    {
      name: 'experience',
      title: 'Experience',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'name',        title: 'Name',        type: 'string' },
            { name: 'year',        title: 'Year',        type: 'string' },
            { name: 'description', title: 'Description', type: 'text', rows: 3 },
          ],
          preview: {
            select: { title: 'name', subtitle: 'year' },
          },
        },
      ],
    },
  ],
}
