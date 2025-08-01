import React from 'react'

export default function SpinningLoader() {
  return (
    <div className="flex justify-center items-center h-screen">
  <div className="w-10 h-10 border-4 border-dashed rounded-full animate-spin border-blue-500"></div>
</div>
  )
}
