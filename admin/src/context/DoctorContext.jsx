import { createContext, useState } from "react";
import axios from 'axios';
import { toast } from "react-toastify";


export const DoctorContext = createContext(null)

const DoctorContextProvider = (props) => {

  const backendUrl = import.meta.env.VITE_BACKENDURL
  const [dToken,setDToken] = useState(
     localStorage.getItem("dToken") ?
    localStorage.getItem("dToken") : ""
  )

  const [appointments, setAppointments] = useState([])
  const [dashData, setDashData] = useState(false)
  const [profileData, setProfileData] = useState(false)


  const getAppointments = async () => {
    try {
      const {data} =await axios.get(`${backendUrl}/api/doctor/appointments`,{headers:{dToken}})
      if(data.success){
        setAppointments(data.appointments.reverse())
      }else{
        toast.error(data.message)
      }
    } catch (error) {
      console.log(error)
      toast.error(error.message || "Something went wrong");
    }

  }

  const completeAppointment = async (appointmentId) => {
    try {
      const {data} =await axios.post(`${backendUrl}/api/doctor/complete-appointment`,{appointmentId},{headers:{dToken}})
      if(data.success){
        toast.success(data.message)
        getAppointments()
      }else{
        toast.error(data.message)
      }


    } catch (error) {
      console.log(error)
      toast.error(error.message || "Something went wrong");

    }

  }

  const cancelAppointment = async (appointmentId) => {
    try {
      const {data} =await axios.post(`${backendUrl}/api/doctor/cancel-appointment`,{appointmentId},{headers:{dToken}})
      if(data.success){
        toast.success(data.message)
        getAppointments()
      }else{
        toast.error(data.message)
      }


    } catch (error) {
      console.log(error)
      toast.error(error.message || "Something went wrong");

    }

  }

  const getDashData = async () => {
    try {
      const {data} =await axios.get(`${backendUrl}/api/doctor/dashboard`,{headers:{dToken}})
      if (data.success) {
        setDashData(data.dashData)
        

      }else{
        toast.error(data.message)
      }
    } catch (error) {
      console.log(error)
      toast.error(error.message || "Something went wrong");
    }

  }

  const getProfileData = async () => {
    try {
      const {data} =await axios.get(`${backendUrl}/api/doctor/profile`,{headers:{dToken}})
      if (data.success) {
        setProfileData(data.profileData)
        console.log(data.profileData)

      }else{
        toast.error(data.message)
      }

    } catch (error) {
      console.log(error)
      toast.error(error.message || "Something went wrong");

    }

  }

  const value = {
    dToken,
    setDToken,
    backendUrl,
    getAppointments,
    appointments,
    setAppointments,
    completeAppointment,
    cancelAppointment,
    getDashData,
    setDashData,
    dashData,
    profileData, setProfileData,
    getProfileData
  }

  return (
    <DoctorContext.Provider value={value}>
      {props.children}
    </DoctorContext.Provider>
  )
}

export default DoctorContextProvider
