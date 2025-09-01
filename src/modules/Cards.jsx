import { FaRegUser } from "react-icons/fa";
import { CiPhone } from "react-icons/ci";
import { MdOutlineEmail } from "react-icons/md";
import { FaRegTrashCan } from "react-icons/fa6";
import styles from "./Cards.module.css"
function Cards({data , deleteHandler}) {
  return (
    <div className={styles.card}>
        <h3><FaRegUser color="green"/>{data.name} {data.lastName}</h3>
        <h3><CiPhone color="green"/>{data.phoneNumber}</h3>
        <h3><MdOutlineEmail color="green"/>{data.email}</h3>
        <FaRegTrashCan onClick={()=>deleteHandler(data.id)} color="tomato" size={"35px"}/>
    </div>
  )
}

export default Cards