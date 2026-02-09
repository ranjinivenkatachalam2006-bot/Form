import { useState } from 'react';
import './App.css'

function App() {

  const[values, setValues] = useState({
    firstname:"",
    lastname:"",
    email:"",
    gender:"",
    contact:"",
    subject:"",
    resume:"",
    url:"",
    about:"",


})
  const hanndleChanges = (e) =>{
    setValues({...values,[e.target.name]:[e.target.value]})
  }
  const handleSubmit = (e) =>{
    e.prevenDefault()
    axios.post("url",values)
    console.log(values)
  }

  const ResetFun = () => {
    setValues({firstname:'',lastname:'', email:'',contact:''})
  }
  return (
    <div className="container">
      <h1>Form in React</h1>
      <form onSubmit={handleSubmit}>
        <label htmlFor="firstnmae">First Name*</label>
        <input type="text" placeholder= "Enter First name"  name="first name"
        onChange={(e) => handleChanges(e)} required value={values.firstname}/>

        <label htmlFor="Lastnmae">Last Name*</label>
        <input type="text" placeholder= "Enter Last name"  name="last name"
        onChange={(e) => handleChanges(e)} required value={values.lastname}/>
        
        <label htmlFor="E-mail">E-mail*</label>
        <input type="email" placeholder= "Enter e-mail"  name="e-mail"
        onChange={(e) => handleChanges(e)} required value={values.email}/>


        <label htmlFor="Contact">Contact*</label>
        <input type="number" placeholder= "0000 0000 00"  name="phone number"
        onChange={(e) => handleChanges(e)} required/>


        <label htmlFor="Gender">Gender</label>
        <input type="radio" name="gender" onChange={(e) => handleChanges(e)} required/>Male
        <input type="radio" name="gender" onChange={(e) => handleChanges(e)} required/>FeMale
        <input type="radio" name="gender"onChange={(e) => handleChanges(e)} required/>Others

        <label htmlFor="Subject">Subject*</label>
        <select name="Subject" id="subject" onChange={(e) => handleChanges(e)} required>
          <option value="math">Math</option>
          <option value="physics">physics</option>
          <option value="chemistry">chemistry</option>
          <option value="biology">biology</option>
          </select>
          <label htmlFor="resume">Resume</label>
          <input type="file" placeholder="select resume" name="resume" onChange={(e) => handleChanges(e)} required></input>

          <label htmlFor="url">URL</label>
          <input type="text" name="url" placeholder="Enter image URl" onChange={(e) => handleChanges(e)} required></input>   

          <label htmlFor="about">About</label> 
          <textarea name="about" id="about" cols="30" rows="30" placeholder="Enter description" onChange={(e) => handleChanges(e)} required></textarea>     
          <button type="reset" onClick={ResetFun}>Reset</button>
          <button type="submit">Submit</button>
          </form>
        
        
        </div>
  );
}

export default App