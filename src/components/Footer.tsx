import React from 'react'

const Footer = () => {
  return (
    <footer className="container bg-gray-800 text-white py-8 mt-12 bottom-0 shadow-2xl w-full">
      <div className=" px-4 md:flex-row space-y-4 md:space-y-0">
        <p className="text-sm text-gray-400 text-center">&copy; {new Date().getFullYear()} Deepak Kalita. All rights reserved.</p>
      </div>
    </footer>

  )
}

export default Footer
