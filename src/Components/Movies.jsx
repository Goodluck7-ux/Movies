"use client"
import Image from 'next/image';
import React, { useEffect, useState } from 'react'

export default function Movies() {
    const [movies, setMovies] = useState([])

    const url = 'https://imdb-top-100-movies.p.rapidapi.com/';
    const options = {
        method: 'GET',
        headers: {
            'x-rapidapi-key': process.env.NEXT_PUBLIC_API_KEY,
            'x-rapidapi-host': 'imdb-top-100-movies.p.rapidapi.com',
            'Content-Type': 'application/json'
        }
    };
    const getMovies = async () => {

        try {
            const response = await fetch(url, options);
            //YOUR RESPONSE WILL COME IN JSON FORMAT SO YOU NEED TO PARSE IT TO JS OBJECT.
            const data = await response.json()
            console.log(data);
            setMovies(data)

            return data

        }


        catch (error) {
            console.error(error.message);
        }
    }

    //useEffect- will be used to handle the side effect and make the getMovies function to run
    //once when the component is mounted. 

    useEffect(() => {
        getMovies()
    }, [])


    return (
        <div className='h-screen w-screen bg-black/50 grid grid-cols-4 gap-4 p-4 overflow-y-scroll'>

            {movies.length>0 ? movies.map(movie => (
                <div className='w-50 group' key={movie.id}>
                    <Image src={movie.image} width={300} height={300} alt="movie poster" className="w-50 h-50" />
                    <div className='hidden bg-gray-700 w-50 h-70 rounded-lg p-4 group-hover:flex flex-col gap-3'>
                        <h2>{movie.title}</h2>
                        <p>{movie.duration}</p>
                        <p>{movie.genre}</p>
                        <p>{movie.description.slice(0, 40)}... Read more!</p>
                        <small>{movie.year}</small>
                    </div>
                </div>
            )) :<p className='text-white text-2xl'>Loading...</p>}

        </div>
    
    )
}

