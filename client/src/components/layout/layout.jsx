import Sidebar from './Sidebar'
import Topbar from './Topbar'

const Layout = ({ children }) => {
  return (
    <div className='flex'>
      <Sidebar />

      <div className='ml-64 w-full'>
        <Topbar />

        <div className='p-6'>
          {children}
        </div>
      </div>
    </div>
  )
}

export default Layout