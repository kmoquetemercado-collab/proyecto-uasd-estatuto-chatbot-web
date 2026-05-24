'use client'

export default function Loading() {
  return (
    <div className="flex justify-start mb-4">
      <div className="bg-gray-200 text-gray-900 rounded-lg rounded-bl-none px-4 py-2">
        <div className="loading">
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </div>
  )
}
