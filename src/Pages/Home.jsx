import React ,{ useEffect, useState } from 'react'
import Moviecard from '../components/Moviecard'



// const movies=[
//     {
//     poster:"https://preview.redd.it/now-that-the-egghead-arc-has-ended-how-do-you-rate-it-v0-o92659cug4pd1.jpeg?auto=webp&s=70be310e54e3290381968038f52da003b056aca1",
//     title:"one piece",
//     release_date:"1999-01-01",
    
// },
// {
//     poster:"https://preview.redd.it/now-that-the-egghead-arc-has-ended-how-do-you-rate-it-v0-o92659cug4pd1.jpeg?auto=webp&s=70be310e54e3290381968038f52da003b056aca1",
//     title:"one piece",
//     release_date:"1999-01-01",
    
// },
// {
//     poster:"https://preview.redd.it/now-that-the-egghead-arc-has-ended-how-do-you-rate-it-v0-o92659cug4pd1.jpeg?auto=webp&s=70be310e54e3290381968038f52da003b056aca1",
//     title:"one piece",
//     release_date:"1999-01-01",
    
// },
// {
//     poster:"https://preview.redd.it/now-that-the-egghead-arc-has-ended-how-do-you-rate-it-v0-o92659cug4pd1.jpeg?auto=webp&s=70be310e54e3290381968038f52da003b056aca1",
//     title:"one piece",
//     release_date:"1999-01-01",
    
// },
// {
//     poster:"https://preview.redd.it/now-that-the-egghead-arc-has-ended-how-do-you-rate-it-v0-o92659cug4pd1.jpeg?auto=webp&s=70be310e54e3290381968038f52da003b056aca1",
//     title:"one piece",
//     release_date:"1999-01-01",
    
// },
// {
//     poster:"https://preview.redd.it/now-that-the-egghead-arc-has-ended-how-do-you-rate-it-v0-o92659cug4pd1.jpeg?auto=webp&s=70be310e54e3290381968038f52da003b056aca1",
//     title:"one piece",
//     release_date:"1999-01-01",
    
// },
// {
//     poster:"https://preview.redd.it/now-that-the-egghead-arc-has-ended-how-do-you-rate-it-v0-o92659cug4pd1.jpeg?auto=webp&s=70be310e54e3290381968038f52da003b056aca1",
//     title:"one piece",
//     release_date:"1999-01-01",
    
// },
// {
//     poster:"https://preview.redd.it/now-that-the-egghead-arc-has-ended-how-do-you-rate-it-v0-o92659cug4pd1.jpeg?auto=webp&s=70be310e54e3290381968038f52da003b056aca1",
//     title:"one piece",
//     release_date:"1999-01-01",
    
// },
// {
//     poster:"https://preview.redd.it/now-that-the-egghead-arc-has-ended-how-do-you-rate-it-v0-o92659cug4pd1.jpeg?auto=webp&s=70be310e54e3290381968038f52da003b056aca1",
//     title:"one piece",
//     release_date:"1999-01-01",
    
// },
// {
//     poster:"https://preview.redd.it/now-that-the-egghead-arc-has-ended-how-do-you-rate-it-v0-o92659cug4pd1.jpeg?auto=webp&s=70be310e54e3290381968038f52da003b056aca1",
//     title:"one piece",
//     release_date:"1999-01-01",
    
// }
// ]





const Home = () => {

    const[movies,setmovies]=useState([])
    const[page,setpage]=useState(1)
    const[search,setsearch]=useState("")

useEffect(()=>{

    let url=`https://api.themoviedb.org/3/movie/popular?page=${page}&api_key=946342744a8ffaf4f288fb774f7c0385`;
    if(search)
        {
        url=`https://api.themoviedb.org/3/search/movie?query=${search}&api_key=946342744a8ffaf4f288fb774f7c0385`
        }
    fetch( url)
    .then((response)=>response.json())
    .then ((data)=>setmovies(data.results))
},[page,search])

  return (
    <div className='p-4 pt-20'>
        <input type='text' placeholder='Search Movies and Series' className='p-2 w-3/4 md:w-1/2 border rounded border-gray-700 bg-gray-900  bg-opacity-60 backdrop-blur-md text-white fixed top-20 left-1/2 transform -translate-x-1/2 z-10' onChange={(e)=>setsearch(e.target.value)}/>
        <div className='movies-container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-20 '>
            {movies.map(movie=>{
                return(
                    <Moviecard key={movie.id} movie={movie}/>
                )
            })}
           
        </div>
        <div className='pagnation-container flex justify-between mt-5'>
            <button disabled={page==1}className='p-2 bg-gray-900 text-white rounded' onClick={()=>{setpage((prev)=>prev -1)}}>PREV</button>
            <button className='p-2 bg-gray-900 text-white rounded' onClick={()=>{setpage((prev)=>prev +1)}}>NEXT</button>
        </div>
    </div>
  )
}

export default Home