import { useContext, useState } from 'react'
import { LeadContext } from '../../context/LeadContext'
import API from '../../services/api'

const LeadTable = () => {
  const { leads, fetchLeads } = useContext(LeadContext)

  const [editingId, setEditingId] = useState(null)

  const [editData, setEditData] = useState({
    name: '',
    company: '',
    status: '',
  })

  const deleteLead = async (id) => {
    try {
      await API.delete(`/leads/${id}`)
      fetchLeads()
    } catch (error) {
      console.log(error)
    }
  }

  const startEdit = (lead) => {
    setEditingId(lead._id)

    setEditData({
      name: lead.name,
      company: lead.company,
      status: lead.status,
    })
  }

  const updateLead = async (id) => {
    try {
      await API.put(`/leads/${id}`, editData)

      setEditingId(null)

      fetchLeads()
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <div className='bg-white shadow rounded-xl p-5'>
      <h2 className='text-2xl font-bold mb-5'>
        Lead Management
      </h2>

      <div className='overflow-x-auto'>
        <table className='w-full'>
          <thead>
            <tr className='bg-gray-100'>
              <th className='p-3 text-left'>Name</th>
              <th className='p-3 text-left'>Company</th>
              <th className='p-3 text-left'>Status</th>
              <th className='p-3 text-left'>Actions</th>
            </tr>
          </thead>

          <tbody>
            {leads.map((lead) => (
              <tr key={lead._id} className='border-b'>
                <td className='p-3'>
                  {editingId === lead._id ? (
                    <input
                      value={editData.name}
                      onChange={(e) =>
                        setEditData({
                          ...editData,
                          name: e.target.value,
                        })
                      }
                      className='border p-2 rounded'
                    />
                  ) : (
                    lead.name
                  )}
                </td>

                <td className='p-3'>
                  {editingId === lead._id ? (
                    <input
                      value={editData.company}
                      onChange={(e) =>
                        setEditData({
                          ...editData,
                          company: e.target.value,
                        })
                      }
                      className='border p-2 rounded'
                    />
                  ) : (
                    lead.company
                  )}
                </td>

                <td className='p-3'>
                  {editingId === lead._id ? (
                    <select
                      value={editData.status}
                      onChange={(e) =>
                        setEditData({
                          ...editData,
                          status: e.target.value,
                        })
                      }
                      className='border p-2 rounded'
                    >
                      <option>New</option>
                      <option>Contacted</option>
                      <option>Qualified</option>
                      <option>Closed</option>
                    </select>
                  ) : (
                    <span className='bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm'>
                      {lead.status}
                    </span>
                  )}
                </td>

                <td className='p-3 flex gap-2'>
                  {editingId === lead._id ? (
                    <button
                      onClick={() =>
                        updateLead(lead._id)
                      }
                      className='bg-green-600 text-white px-4 py-2 rounded'
                    >
                      Save
                    </button>
                  ) : (
                    <button
                      onClick={() => startEdit(lead)}
                      className='bg-yellow-500 text-white px-4 py-2 rounded'
                    >
                      Edit
                    </button>
                  )}

                  <button
                    onClick={() =>
                      deleteLead(lead._id)
                    }
                    className='bg-red-600 text-white px-4 py-2 rounded'
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default LeadTable