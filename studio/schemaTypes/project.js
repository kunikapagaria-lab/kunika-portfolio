export default {
  name: 'project',
  title: 'Project',
  type: 'document',
  fields: [
    {
      name: 'name',
      title: 'Name',
      type: 'string',
      validation: (R) => R.required(),
    },
    {
      name: 'image',
      title: 'Image',
      type: 'image',
      options: { hotspot: true },
    },
    {
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 3,
    },
    {
      name: 'githubUrl',
      title: 'GitHub Link',
      type: 'url',
      description: 'Optional — leave blank if private',
    },
    {
      name: 'liveUrl',
      title: 'Live Site Link',
      type: 'url',
      description: 'Optional — deployed project URL',
    },
  ],
  preview: {
    select: { title: 'name', media: 'image' },
  },
}
