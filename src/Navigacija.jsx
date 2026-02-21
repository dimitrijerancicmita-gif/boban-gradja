import { useNavigate } from 'react-router-dom'

function Navigacija(){
    const navigate = useNavigate()
    const handleChange = (e) => {
        navigate(e.target.value)
    }

    return(
        <>
            <div className="navigacija" >
                <img src="./src/assets/logo.png" alt="logo"></img>
                <select onChange={handleChange}>
                    <option value="/">Početna</option>
                    <option value="/kontakt">Kontakt</option>
                    <option value="/onama">O nama</option>
                </select>
  
            </div>
        </>
    );
}
export default Navigacija