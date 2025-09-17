import React, { useContext, useState } from 'react'
import GenreFilter from '../components/GenreFilter'
import { WatchListContext } from '../context/WatchListContext'
import Moviecard from '../components/Moviecard'

const Watchlist = () => {
    const{Watchlist,genreList}=useContext(WatchListContext)

    const[search,setsearch]=useState("")
    const[selectiongenre,setselectiongenre]=useState("")
    const filteredmovies=Watchlist
    .filter((movie)=>
            movie.title.toLowerCase().includes(search.toLowerCase()))
    .filter((movie)=>{
        return !selectiongenre || movie.genre_ids.includes(Number(selectiongenre))
    })
  return (
    <div className='p-4 pt-20'>
        <input type='text' placeholder='Search Movies and Series' className='p-2 w-3/4 md:w-1/2 border rounded border-gray-700 bg-gray-900  bg-opacity-60 backdrop-blur-md text-white fixed top-20 left-1/2 transform -translate-x-1/2 z-10' onChange={(e)=>setsearch(e.target.value)} />
    
    <div className='mt-20 flex justify-center'>
        <GenreFilter genreList={genreList} setselectiongenre={setselectiongenre}/>
    </div>

     <div className='movies-container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-20 '>
            {filteredmovies.map(movie=>{
                return(
                    <Moviecard key={movie.id} movie={movie}/>
                )
            })}
           
        </div>
    
    </div>
  

)

}

export default Watchlist