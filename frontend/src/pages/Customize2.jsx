import React, { useContext, useState } from 'react'
import { userDataContext } from '../context/userContext'
import axios from 'axios'
import { ImBackward2 } from "react-icons/im";
import { useNavigate } from 'react-router-dom';


function Customize2() {
    const {userData,serverUrl,backendImage,selectedImage,setUserData}=useContext(userDataContext)
    const [assistantName,setAssistantName]=useState(userData?.AssistantName || "")
    const[loading,setLoading]=useState(false)
    const navigate=useNavigate()

    const handleUpdateAssistant=async ()=>{
      setLoading(true)
        try {
            let formData=new FormData()
            formData.append("assistantName",assistantName)
            if(backendImage){
                formData.append("assistantImage",backendImage)
            }else{
                formData.append("imageUrl",selectedImage)
            }

            const result=await axios.post(`${serverUrl}/api/user/update`,formData,{withCredentials:true})
            setLoading(false)
            console.log(result.data)
            setUserData(result.data)
            navigate("/")
        } catch (error) {
          setLoading(false)
            console.log(error)
        }
    }  

  return (
    <div className='w-full h-[100vh] bg-gradient-to-t from-[black] to-[#030353] flex justify-center items-center flex-col p-[20px] relative'>
      <ImBackward2 className='absolute top-[30px] left-[30px] cursor-pointer text-white w-[25px] h-[25px]'onClick={()=>navigate("/customize")}/>
      <h1 className='text-white mb-[40px] text-[30px] text-center'>Babua apan <span className='text-red-700'>Assistan ka nam likhu</span></h1>
      <input type="text" placeholder='eg:shifra' className='w-full max-w-[600px] h-[60px] outline-none border-2 border-white bg-transparent text-white placeholder-gray-300 px-[20px] py-[10px] rounded-full text-[18px]' required onChange={(e)=>setAssistantName(e.target.value)} value={assistantName}/>
      {assistantName && <button className='min-w-[300px] h-[60px] mt-[10px] text-black font-semibold bg-white rounded-full text-[19px] cursor-pointer' disabled={loading} onClick={()=>{handleUpdateAssistant()
      }}>{!loading?"Aha ke Assistan ready bhel":"Loading..."}</button>}

    </div>
  )
}

export default Customize2
