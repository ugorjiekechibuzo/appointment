import doctorModel from "../models/doctorModel.js"
import jwt from "jsonwebtoken"
import bcrypt from "bcrypt";
import appointmentModel from '../models/appointmentModel.js';


const changeAvailabilty = async (req, res) => {

  try {

    const { docId } = req.body

    const docData = await doctorModel.findById(docId)
    //This will change the available property. if the docData.available id true, it makes it false
    await doctorModel.findByIdAndUpdate(docId, { available: !docData.available })
    res.json({ success: true, message: "Availability Changed" })

  } catch (error) {
    console.log(error)
    res.json({ success: true, message: error.message })

  }
}

//ALL doctor list for frontend

const doctorList = async (req, res) => {

  try {

    const doctors = await doctorModel.find({}).select(['-password', '-email'])
    res.json({ success: true, doctors })

  } catch (error) {
    console.log(error)
    res.json({ success: true, message: error.message })
  }

}

//API for Doctors LOgin
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET,)
}

const loginDoctor = async (req, res) => {
  try {
    const { email, password } = req.body
    const doctor = await doctorModel.findOne({email})

    if (!doctor) {
     return res.json({ success: false, message: "Invalid credentials" })
    }

    //matching password
    const match = await bcrypt.compare(password, doctor.password)
    if (match) {
    // const token = jwt.sign({ id:doctor._id }, process.env.JWT_SECRET,)
      const token = generateToken(doctor._id)
      res.json({ success: true, token })
    } else {
      res.json({ success: false, message: "Invalid Login credentials" })
    }




  } catch (error) {
    console.log(error)
    res.json({ success: true, message: error.message })
  }
}

//API to get doctors appointment for Doctor panel
const appointmentDoctor = async (req,res) => {

  try {
    const { docId } = req.body
    const appointments = await appointmentModel.find({ docId })
    res.json({ success: true, appointments  })



  } catch (error) {
    console.log(error)
    res.json({ success: true, message: error.message })
  }

}

//API to mark appointment completed

const completeAppointment = async (req,res) => {

  try {

    const {docId, appointmentId} = req.body
    const appointmentData = await appointmentModel.findById(appointmentId)

    if(appointmentData && appointmentData.docId === docId){

      await appointmentModel.findByIdAndUpdate(appointmentId, {isCompleted:true})
      return res.json({ success: true, message:"Appointment completed" })
    }else{
     return res.json({ success: false, message: "Mark Failed" })
    }

  } catch (error) {
    console.log(error)
    res.json({ success: true, message: error.message })

  }

}

//API to cancel appointment for doctor panel

const cancelAppointment = async (req,res) => {

  try {

    const {docId, appointmentId} = req.body
    const appointmentData = await appointmentModel.findById(appointmentId)

    if(appointmentData && appointmentData.docId === docId){

      await appointmentModel.findByIdAndUpdate(appointmentId, {cancelled:true})
      return res.json({ success: true, message:"Appointment cancelled" })
    }else{
     return res.json({ success: false, message: "Cancellation Failed" })
    }

  } catch (error) {
    console.log(error)
    res.json({ success: true, message: error.message })

  }

}

//API to get dashboard data for doctor panel

const doctorDashboard = async (req,res) => {

  try {

    const {docId} = req.body
    const appointments = await appointmentModel.find({docId})

    let earnings = 0

    appointments.map((item)=>{
      if(item.isCompleted || item.payment){
        earnings += item.amount
      }
    })

    let patients = []
    appointments.map((item)=> {
      if(!patients.includes(item.userId)){
        patients.push(item.userId)
      }
    })

    const dashData = {
      earnings,
      appointments: appointments.length,
      patients: patients.length,
      latestAppointments : appointments.reverse().slice(0,5)
    }
    res.json({ success: true, dashData })

  } catch (error) {
    console.log(error)
    res.json({ success: true, message: error.message })
  }

}


//API to get doctor profile for doctor panel

const doctorProfile = async (req, res) => {

  try {
    const {docId} = req.body
    const profileData = await doctorModel.findById(docId).select("-password")
    res.json({ success: true, profileData })

  } catch (error) {
    console.log(error)
    res.json({ success: true, message: error.message })
  }
}

//API to update doctor profile data from Doctor panel

const updateDoctorProfile = async ( req, res) => {


  try {
    const {docId,  fees, address, available} = req.body
    await doctorModel.findByIdAndUpdate(docId,{fees, address, available})
    return res.json({ success: true, message:"Profile Updated" })


  } catch (error) {
    console.log(error)
    res.json({ success: true, message: error.message })

  }
}


export {updateDoctorProfile,doctorProfile, changeAvailabilty, doctorList, loginDoctor, appointmentDoctor,completeAppointment,cancelAppointment,doctorDashboard }
