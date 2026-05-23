import MetricCards from '../components/dashboard/MetricCards'
import PipelineChart from '../components/dashboard/PipelineChart'
import LeadList from '../components/dashboard/LeadList'

const Dashboard = () => {
  return (
    <div>
      <MetricCards />

      <div className='grid grid-cols-1 lg:grid-cols-2 gap-5 mt-5'>
        <PipelineChart />
        <LeadList />
      </div>
    </div>
  )
}

export default Dashboard