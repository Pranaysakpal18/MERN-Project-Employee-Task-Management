import React from 'react'

const TaskStatusTabs = ({tabs,activeTab,setActiveTab}) => {
  return (
    <div className='my-2'>
        <div className='flex'>
            {tabs.map((tab)=>(
                <button onClick={()=>setActiveTab(tab.label)} key={tab.label} className={`relative px-3 md:px-4 py-2 text-sm font-medium ${
                    activeTab ===tab.label ? "text-blue-600" : "text-gray-600 hover:text-gray-700"
                } cursor-pointer`}>
                    <div className='flex items-center'>
                        <span className='text-lg'>{tab.label}</span>

                        <span className={`text-sm ml-2 px-2 py-0.5 rounded-full ${activeTab === tab.label ?"bg-blue-500 text-white" : "bg-gray-300 text-gray-800"}`}>
                            ({tab.count})
                        </span>

                    </div>
                    {/* underline */}
            {activeTab === tab.label && (
              <span className="absolute left-0 bottom-0 w-full h-0.5 bg-blue-600 rounded"></span>
            )}

                </button>
            ))}
        </div>
      
    </div>
  )
}

export default TaskStatusTabs
