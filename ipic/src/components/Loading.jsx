import React from 'react'

const Loading = () => {
  return (
    <div className="flex justify-content items-center h-full mt-4">
      <div className="border-t-transparent border-4 w-10 h-10 rounded-full border-t-blue-500 border-r-blue-500 border-b-blue-500 border-l-blue-500 animate-spin"></div>
    </div>
  )
}

export default Loading