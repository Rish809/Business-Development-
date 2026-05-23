import { useState, useContext } from 'react'
import API from '../../services/api'
import { LeadContext } from '../../context/LeadContext'

const LeadForm = () => {
  const { fetchLeads } = useContext(LeadContext)

  const [formData, setFormData] = useState({
    name: '',
    company: '',
    status: 'New',
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    console.log(formData)

    try {
      const res = await API.post('/leads', formData)

      console.log(res.data)

      alert('Lead Added Successfully')

      fetchLeads()

      setFormData({
        name: '',
        company: '',
        status: 'New',
      })
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <div className='bg-white shadow rounded-xl p-5 mb-5'>
      <h2 className='text-2xl font-bold mb-5'>
        Add New Lead
      </h2>

      <form
        onSubmit={handleSubmit}
        className='grid grid-cols-1 md:grid-cols-3 gap-4'
      >
        <input
          type='text'
          name='name'
          placeholder='Lead Name'
          value={formData.name}
          onChange={handleChange}
          className='border p-3 rounded-lg'
          required
        />

        <input
          type='text'
          name='company'
          placeholder='Company Name'
          value={formData.company}
          onChange={handleChange}
          className='border p-3 rounded-lg'
          required
        />

        <select
          name='status'
          value={formData.status}
          onChange={handleChange}
          className='border p-3 rounded-lg'
        >
          <option value='New'>New</option>
          <option value='Contacted'>Contacted</option>
          <option value='Qualified'>Qualified</option>
          <option value='Closed'>Closed</option>
        </select>

        <button
          type='submit'
          className='bg-blue-600 text-white py-3 rounded-lg col-span-1 md:col-span-3'
        >
          Add Lead
        </button>
      </form>
    </div>
  )
}

export default LeadForm