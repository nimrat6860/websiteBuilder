import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { url } from '../App'
import axios from 'axios'

function Livesite() {
    const {slug}=useParams()
    const [html,setHtml]=useState("")
    const [error,setError]=useState("")
    useEffect(() => {
        const handleGetWebsite = async () => {
            try {
                const result = await axios.get(`${url}/api/website/getbyslug/${slug}`)
               setHtml(result.data.latestCode)
            } catch (error) {
                console.log(error)
                setError("site not found")
            }
        }
        handleGetWebsite()
    }, [slug])

if(error){
    return (
        <div className='h-screen flex items-center justify-center bg-black text-white'>
            {error}
        </div>
    )
}
  return (
    <iframe title='Live Site' srcDoc={html} className='w-screen h-screen border-none' sandbox='allow-scripts allow-same-origin allow-forms'/>
  )
}

export default Livesite
