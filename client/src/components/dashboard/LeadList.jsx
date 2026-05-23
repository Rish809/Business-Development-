import { useContext } from 'react'
import { LeadContext } from '../../context/LeadContext'

const LeadList = () => {
  const { leads } = useContext(LeadContext)

  return (
    <div className='bg-white shadow rounded-xl p-5'>
      <h2 className='text-xl font-bold mb-5'>
        Recent Leads
      </h2>

      <div className='space-y-4'>
        {leads.length > 0 ? (
          leads.map((lead) => (
            <div
              key={lead._id}
              className='border rounded-lg p-4'
            >
              <div className='flex justify-between items-center'>
                <div>
                  <h3 className='font-semibold text-lg'>
                    {lead.name}
                  </h3>

                  <p className='text-gray-500'>
                    {lead.company}
                  </p>
                </div>

                <span className='bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm'>
                  {lead.status}
                </span>
              </div>
            </div>
          ))
        ) : (
          <p>No Leads Found</p>
        )}
      </div>
    </div>
  )
}

export default LeadList