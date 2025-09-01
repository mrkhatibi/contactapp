import styles from "./Form.module.css";
import { v4 as uuidv4 } from "uuid";
import {toast, Toaster} from "react-hot-toast"

function Form({ data, setData, setAllData, allData }) {
  const SubmitHandler = (e) => {
    e.preventDefault();
    console.log(data);
    let all = [...allData, data];
    all = all.map(item=>({...item , id : uuidv4()}))
    setAllData(all);
    localStorage.setItem("data", JSON.stringify(all));
    setData({ name: "", lastName: "", phoneNumber: "", email: "" });
    toast.success("User successfuly Added")

  };

  const inputs = [
    { type: "text", name: "name", placeholder: "Name" },
    { type: "text", name: "lastName", placeholder: "lastName" },
    { type: "number", name: "phoneNumber", placeholder: "09451321542" },
    { type: "email", name: "email", placeholder: "email@email.com" },
  ];
  return (
    <form className={styles.container} onSubmit={SubmitHandler}>
             <Toaster/>

      <div className={styles.form}>
        {inputs.map((input, index) => (
          <input
            key={index}
            type={input.type}
            name={input.name}
            placeholder={input.placeholder}
            value={data[input.name]}
            onChange={(e) => setData({ ...data, [input.name]: e.target.value })}
          />
        ))}
      </div>

      <button type="submit">Submit</button>
    </form>
  );
}

export default Form;
