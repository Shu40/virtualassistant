import React, { useContext, useRef, useState } from 'react'
import Cards from '../components/Cards'
import images1 from "../assets/images1.jpg"
import images2 from "../assets/images2.jpg"
import images3 from "../assets/images3.jpg"
import images4 from "../assets/images4.jpg"
import images5 from "../assets/images5.jpg"
import images6 from "../assets/images6.jpg"
import images7 from "../assets/authBg.png"
import { PiUploadSimpleBold } from "react-icons/pi";
import { userDataContext } from '../context/userContext'
import { useNavigate } from 'react-router-dom'
import { ImBackward2 } from "react-icons/im";




function Customize() {
    const {serverUrl,userData,setUserData,backendImage,setBackendImage,frontendImage,setFrontendImage,selectedImage,setSelectedImage}=useContext(userDataContext)
    const navigate=useNavigate()
    const inputImage=useRef()
    const handleImage=(e)=>{
       const file=e.target.files[0]
       setBackendImage(file)
       setFrontendImage(URL.createObjectURL(file))
    }
  return (
    <div className='w-full h-[100vh] bg-gradient-to-t from-[black] to-[#030353] flex justify-center items-center flex-col p-[20px] '>
        <ImBackward2 className='absolute top-[30px] left-[30px] cursor-pointer text-white w-[25px] h-[25px]'onClick={()=>navigate("/")}/>
        <h1 className='text-white mb-[40px] text-[30px] text-center'>Select karu <span className='text-red-700'>pasandida assistant</span></h1>
        <div className='w-full max-w-[900px] flex justify-center items-center flex-wrap gap-[15px]'>
        <Cards image={images1}/>
        <Cards image={images2}/>
        <Cards image={images3}/>
        <Cards image={images4}/>
        <Cards image={images5}/>
        <Cards image={images6}/>
        <Cards image={images7}/>
        <div className={`w-[70px] h-[140px] lg:w-[150px] lg:h-[250px] bg-[#030326] border-2 border-[blue] rounded-2xl overflow-hidden hover:shadow-2xl hover:shadow-blue-950 cursor-pointer hover:border-4 hover:border-white flex items-center justify-center ${selectedImage=="input"?"border-4 border-white shadow-2xl shadow-blue-950":null} `}onClick={()=>{
            inputImage.current.click()
            setSelectedImage("input")
        
        }
        }>
            {!frontendImage && <PiUploadSimpleBold className='text-white w-[25px] h-[25px]'/>}
            {frontendImage && <img src={frontendImage} className='h-full object-cover'/>}
        
      
        </div>
        <input type="file" accept='image/*' ref={inputImage} hidden onChange={handleImage}/>
        </div>

        {selectedImage && <button className='min-w-[120px] h-[60px] mt-[10px] text-black font-semibold bg-white rounded-full text-[19px] cursor-pointer' onClick={()=>navigate("/customize2")}>Next</button>}
        

      
    </div>
  )
}

export default Customize
