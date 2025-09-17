import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import { WatchListContext } from '../context/WatchListContext'

const Navbar = () => {
  const {Watchlist}=useContext(WatchListContext)
  return (
    <nav className='bg-blue-950 p-4 text-white flex justify-between fixed w-full top-0 z-10'>
        <Link to="/" className='text-3xl font-extrabold'>MovieMania</Link>
        <Link to="/Watchlist" className='text-xl font-bold'>Watchlist({Watchlist.length})</Link>
    </nav>
  )
}

export default Navbar