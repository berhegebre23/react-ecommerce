import React from 'react'
import { Link } from 'react-router-dom'
import Button from '../components/Button.jsx'
import { useNavigate } from 'react-router-dom';

function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="h-[65vh] flex flex-col  items-center justify-between text-center  bg-white">

        <div className='flex flex-col w-full flex-5 justify-end'>
          <h1 className="text-8xl font-medium text-black mb-8">404 Not Found</h1>
          <p className="text-base font-normal text-black mb-10">Your visited page not found. You may go home page.</p>
        </div>

        <div className='w-full flex-2 '>
            
            <Button
                label="Back to home page"
                onClick={() => navigate("/")}
                variant="primary"
                size="lg"
                rounded="sm"
            />
        </div>
        
    </div>
  )
}

export default NotFound