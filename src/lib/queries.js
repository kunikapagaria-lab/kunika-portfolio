export const profileQuery = `*[_type == "profile"][0]{
  profileImage { asset->{ url }, hotspot },
  skillGroups[]{ category, items },
  experience[]{ name, year, description }
}`

export const projectsQuery = `*[_type == "project"] | order(_createdAt asc){
  _id,
  name,
  description,
  image{ asset->{ url }, hotspot },
  githubUrl,
  liveUrl
}`

export const contactQuery = `*[_type == "contactInfo"][0]{
  leadText,
  availabilityNote,
  links[]{ label, value, url }
}`
