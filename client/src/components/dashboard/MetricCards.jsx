const MetricCards = () => {
  const cards = [
    {
      title: 'Total Leads',
      value: 120,
    },
    {
      title: 'Qualified Leads',
      value: 45,
    },
    {
      title: 'Deals Closed',
      value: 18,
    },
    {
      title: 'Revenue',
      value: '₹8.5L',
    },
  ]

  return (
    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5'>
      {cards.map((card, index) => (
        <div
          key={index}
          className='bg-white shadow rounded-xl p-5'
        >
          <h3 className='text-gray-500'>
            {card.title}
          </h3>

          <p className='text-3xl font-bold mt-2'>
            {card.value}
          </p>
        </div>
      ))}
    </div>
  )
}

export default MetricCards