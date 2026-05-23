import { Link } from 'react-router-dom'

const Sidebar = () => {
  return (
    <div className='w-64 bg-slate-900 text-white h-screen fixed p-5'>
      <h1 className='text-2xl font-bold mb-10'>
        Manufact CRM
      </h1>

      <div className='flex flex-col gap-5'>
        <Link to='/'>Dashboard</Link>

        <Link to='/leads'>Leads</Link>

        <Link to='/pipeline'>Pipeline</Link>

        <Link to='/communications'>
          Communications
        </Link>

        <Link to='/performance'>Performance</Link>

        <Link to='/reports'>Reports</Link>
      </div>
    </div>
  )
}

export default Sidebar