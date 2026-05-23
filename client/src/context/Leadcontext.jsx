import { createContext, useEffect, useState } from 'react'
import API from '../services/api'

export const LeadContext = createContext()

export const LeadProvider = ({ children }) => {
  const [leads, setLeads] = useState([])

  const fetchLeads = async () => {
    try {
      const res = await API.get('/leads')
      setLeads(res.data)
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    fetchLeads()
  }, [])

  return (
    <LeadContext.Provider
      value={{
        leads,
        setLeads,
        fetchLeads,
      }}
    >
      {children}
    </LeadContext.Provider>
  )
}