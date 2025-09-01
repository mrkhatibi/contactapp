import Cards from "../modules/Cards"
import {toast, Toaster} from "react-hot-toast"
function ContactsList({setAllData,allData}) {
  const deleteHandler =(id)=> {
    const user = allData.filter(item=>(item.id !== id))
    setAllData(user)
    toast.success("User successfuly deleted")
  }
  return (
    <div>
       <Toaster/>
        {allData.map((data , index)=> (
            <Cards key={index} data={data} deleteHandler={deleteHandler}/>
        ))}
    </div>
  )
}

export default ContactsList