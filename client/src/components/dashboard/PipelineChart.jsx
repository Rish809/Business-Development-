import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

const data = [
  {
    stage: 'New',
    leads: 40,
  },
  {
    stage: 'Contacted',
    leads: 30,
  },
  {
    stage: 'Qualified',
    leads: 20,
  },
  {
    stage: 'Closed',
    leads: 10,
  },
]

const PipelineChart = () => {
  return (
    <div className='bg-white shadow rounded-xl p-5'>
      <h2 className='text-xl font-bold mb-5'>
        Pipeline Overview
      </h2>

      <ResponsiveContainer width='100%' height={300}>
        <BarChart data={data}>
          <XAxis dataKey='stage' />
          <YAxis />
          <Tooltip />
          <Bar dataKey='leads' fill='#2563eb' />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

export default PipelineChart