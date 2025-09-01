import { useState } from "react"
import ContactsList from "./ContactsList"
import Form from "../templates/Form"

function Home() {
  const localdata = JSON.parse(localStorage.getItem("data"))
  console.log(localdata)
  const [allData , setAllData] = useState(localdata || [])
  const [data , setData] = useState(
    {
      name : "" ,
      lastName : "" ,
      phoneNumber : "" ,
      email : "",
      id : ""
    }
  )
  return (
   <>
   <Form data={data} setData={setData} setAllData={setAllData} allData={allData}/>
   <ContactsList setAllData={setAllData} allData={allData}/>
   </>
  )
}

export default Home