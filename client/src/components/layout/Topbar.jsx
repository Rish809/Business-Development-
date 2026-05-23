const Topbar = () => {
  return (
    <div className='bg-white shadow p-4 flex justify-between'>
      <h2 className='text-2xl font-bold'>
        BDA Team Module
      </h2>

      <button className='bg-blue-600 text-white px-5 py-2 rounded'>
        Logout
      </button>
    </div>
  )
}

export default Topbar