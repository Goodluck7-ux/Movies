"use client"
import React, { useEffect, useState } from 'react'
import { FaSearch } from "react-icons/fa";
import { IoMdDownload } from "react-icons/io";
import { FaPlus } from "react-icons/fa6";
import Image from 'next/image';

export default function Audio() {
    const [songs, setSongs] = useState([])



    const url = 'https://audiomack-scraper.p.rapidapi.com/audiomack/charts/albums?page=1';

    const options = {
        method: 'GET',
        headers: {
            'x-rapidapi-key': process.env.NEXT_PUBLIC_API_KEY,
            'x-rapidapi-host': 'audiomack-scraper.p.rapidapi.com',
            'Content-Type': 'application/json'
        }
    };
    const getSongs = async () => {

        try {
            const response = await fetch(url, options);
            const data = await response.json();
            console.log(data);
            setSongs(data.results)

            // return data
        }
        catch (error) {
            console.error(error.message);
        }
    }




        useEffect(() => {
            getSongs()

        }, [])

        return (
            <div>
                <nav className='bg-black text-white flex items-center justify-between px-6 py-3'>
                    <div className='flex items-center gap-4'>
                        <img src="data:image/jpeg;base64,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" alt="Logo"
                            className=" relative left-4 h-8 w-auto"></img>
                        <h1 className='text-xl font-bold text-white'>audiomack</h1>

                        <button className='text-sm  flex text-white px-2 py-1 rounded-sm font-medium hover:text-orange-400'>
                            Get plus <span className='text-orange-400 flex'><FaPlus /></span> </button>
                    </div>

                    <div className='w-70 flex' >
                        <span className='text-orange-400'><FaSearch /></span>
                        <input type="text"
                            placeholder='Search for artists, songs, albums!'
                            className='w-full px-4 py-2 rounded-full text-gray-400' />
                    </div>

                    <div className='flex gap-6 font-semibold mr-5'>
                        <p className='text-orange-400 cursor-pointer'>DISCOVER</p>
                        <p className='cursor-pointer'>PLAYLISTS</p>
                        <p className='cursor-pointer'>ORIGINALS</p>
                    </div>

                    <div className='flex  gap-3 font-semibold mr-5'>
                        <p className='text-sm cursor-pointer text-white hover:text-orange-400'>Create an Account</p>
                        <p className='text-sm cursor-pointer text-white hover:text-orange-400'>Sign In</p>
                    </div>

                    <button className='bg-gray-950 flex text-white px-4 py-1 rounded font-semibold hover:opacity-90'>
                        <span className='text-orange-400'><IoMdDownload /></span> UPLOAD
                    </button>
                </nav>

                <section className="relative bg-[#0f172a] text-white overflow-hidden">
                    <div className="absolute inset-0  from-black via-[#0f172a] to-[#1e293b] opacity-90"></div>
                    <div className="relative max-w-7xl mx-auto px-6 py-20 flex flex-col lg:flex-row items-center">


                        <div className="w-full lg:w-1/2 relative h-400px lg:h-500px">

                            <img
                                src="https://i.audiomack.com/banner@2x.webp?width=1332"
                                alt="app"
                                className="absolute w-50 lg:w-60 rotate-[-15deg] left-0 top-10 shadow-2xl"
                            />

                            <img
                                src="https://i.audiomack.com/banner@2x.webp?width=1332"
                                alt="app"
                                className="absolute w-52 lg:w-64 rotate-[5deg] left-24 top-0 shadow-2xl"
                            />

                            <img
                                src="https://i.audiomack.com/banner@2x.webp?width=1332"
                                alt="app"
                                className="absolute w-52 lg:w-60 rotate left-48 top-16 shadow-5xl"
                            />
                        </div>

                        <div className="w-full lg:w-1/2 mt-10 lg:mt-0 text-center lg:text-left">

                            <h1 className="text-3xl lg:text-5xl font-bold leading-tight">
                                The music platform{" "}
                                <span className="text-orange-400">
                                    empowering artists.
                                </span>
                            </h1>

                            <p className="mt-4 text-gray-300 max-w-md mx-auto lg:mx-0">
                                Audiomack is an artist-first music platform that helps musicians
                                reach and engage fans across the world.
                            </p>

                            <button className="mt-6 bg-orange-400 text-black px-6 py-3 rounded-full font-semibold hover:bg-orange-500 transition">
                                Upload your music for FREE
                            </button>
                        </div>
                    </div>
                </section>

                <h1 className='text-3xl text-white bg-black font-bold'>TRENDING ALBUMS</h1>
                <div className=' bg-black/50 grid grid-cols-5 gap-2 p-4 overflow-y-scroll'>


                    {songs.length > 0 ? (
                        songs.map((song) => (
                            <div className="w-50 group" key={song.id}>
                                <Image
                                    src={song.image}
                                    width={300}
                                    height={300}
                                    alt={song.title}
                                    className="w-50 h-50"
                                />

                                <div className=" text-white bg-gray-700 w-50 h-30 rounded-lg p-4 hover:flex flex-col gap-3">
                                    <h2>{song.title}</h2>
                                    <p>{song.artist}</p>
                                    <small>{song.duration}</small>
                                </div>
                            </div>
                        ))
                    ) : (
                        <p className="text-white text-2xl">Loading...</p>
                    )}
                </div>




            </div>
        )
    }

