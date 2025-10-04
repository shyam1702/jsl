import React from 'react'

const Navbar = () => {
  return (
    <div>
        <div className="flex bg-amber-300 h-[3em] w-full justify-between items-center">
            <div className="ml-[3rem] font-extrabold text-4xl">PROJECT</div>
            <ul className="inline-flex mx-2 gap-2">
                <li className=""><a href="#" className="">home</a></li>
                <li className=""><a href="#" className="">about</a></li>
                <li className=""><a href="#" className="">contact</a></li>
                <li className=""><a href="#" className="">projects</a></li>
            </ul>
        </div>
    </div>
  )
}

export default Navbar