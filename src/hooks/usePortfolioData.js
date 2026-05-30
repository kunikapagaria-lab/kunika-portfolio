import { useState, useEffect } from 'react'
import { client } from '../lib/sanity'
import { profileQuery, projectsQuery, contactQuery } from '../lib/queries'

export function usePortfolioData() {
  const [data, setData] = useState({ profile: null, projects: [], contact: null })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    Promise.all([
      client.fetch(profileQuery),
      client.fetch(projectsQuery),
      client.fetch(contactQuery),
    ])
      .then(([profile, projects, contact]) => {
        setData({ profile, projects, contact })
        setLoading(false)
      })
      .catch((err) => {
        setError(err)
        setLoading(false)
      })
  }, [])

  return { data, loading, error }
}
