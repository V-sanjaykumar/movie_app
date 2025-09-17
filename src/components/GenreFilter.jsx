import React, { useContext } from 'react'

const GenreFilter = ({genreList,setselectiongenre}) => {
  
  return (
    <select className='p-2 mt-2 mb-2 bg-gray-900 bg-opacity-60 backdrop-blur-md text-white border rounded'
    onClick={(e)=>setselectiongenre(e.target.value)}>
       <option value="">All Genres</option>
       
        {genreList.map((genre)=>{
          return(
                  <option key={genre} value={genre.id}>{genre.name}</option> 
          )
        
        })}

    </select>
  )
}

export default GenreFilter