import React from 'react'
import { useState } from "react";

function FormData() {
    const [formdata, setformdata] = useState({
        name : '',
        email : '',
        password : '',
        mobile : ''
      });
    
      const [error,seterror] = useState({}) ;
      const [tabledata , setTabledata] = useState([]);
    
      const handlechange = (e) => {
        setformdata({
          ...formdata,
          [e.target.name]:e.target.value,
        });
      };
    
      const validate = () =>{
        let error = {} ;
    
        if(formdata.name.trim() === ""){
          error.name = "name is Required" ;
        }
    
        if(formdata.email === ""){
          error.email = "email is required";
        } else if( !/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(formdata.email)){
          error.email = "invalid email" ;
        }
      
    
      if(formdata.password.length < 8){
        error.password = "Password must be 8 characters long" ;
      }
    
      if(formdata.mobile === ""){
        error.mobile = "enter mobile number" ;
      } else if (!/^\d{10}$/.test(formdata.mobile)){
        error.mobile = "enter valid 10 digit mobile number" ;
      }
    
      seterror(error) ;
    
    
      return Object.keys(error).length === 0 ;
    
    
      };
    
    
      const handleSubmit = (e) =>{
        e.preventDefault() ;
    
        if(validate()){
            setTabledata([...tabledata,formdata]);
    
          setformdata({
            name :'',
            email : '',
            password : '',
            mobile :''
            
          }) ;
    
          seterror({});
        }
    
      };
  return (
    <div>
      <div className='text-center container mt-5 '>

        <h1 className=' mb-4'>Registration Form</h1>

        <div className='col-md-6 mx-auto'>


        <div className='d-flex text-center shadow p-4 justify-content-center card '>
        
        <form onSubmit={handleSubmit}>

            <div className='mt-2 '>
                <label htmlFor="name" className='form-label'>Name *
                </label>
                <input type="text" name='name' className={`form-control ${error.name ? 'is-invalid' : ''}`}
                    value={formdata.name}
                    onChange={handlechange} />

                <div className='invalid-feedback'>
                    {error.name}
                </div>
            </div>

            <div className='mt-2'>
                <label htmlFor="email" className='form-label'>Email *
                </label>
                    <input type="email" name='email' className={`form-control ${error.email ? "is-invalid " : ""} `}
                    value={formdata.email}
                    onChange={handlechange} />

                <div className='invalid-feedback'>
                    {error.email}
                </div>
            </div>

            <div className='mt-2'>
                <label htmlFor="password" className='form-label'>Password *
                </label>
                <input type="password" name='password' className={`form-control ${error.password ? "is-invalid" : ''}`}
                    value={formdata.password}
                    onChange={handlechange} />

                <div className='invalid-feedback'>
                    {error.password}
                </div>
            </div>

            <div className='mt-2'>
                <label htmlFor="mobile" className='form-label'> Mobile *
                </label>
                <input type="number" name='mobile' className={`form-control ${error.mobile ? 'is-invalid' : ''}`}
                    value={formdata.mobile}
                    onChange={handlechange} />

                <div className='invalid-feedback'>
                    {error.mobile}
                </div>
            </div>


            <button className='mt-2 btn btn-outline-secondary'>
                Submit
            </button>

        </form>

        </div>



        <div className='mt-5'>

            <h2 className='mb-3'>Submitted Data</h2>

            <table className='table table-bordered table-striped'>

                <thead className='table-dark'>

                    <tr>
                        <th>S.No.</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>MObie</th>
                        <th>Password</th>
                    </tr>

                </thead>


                <tbody>
                    {tabledata.length === 0 ? (
                        <tr>
                            <td className='text-center' colSpan={5}>No Data Found</td>
                        </tr>

                    ) : (tabledata.map((item , index ) => (

                        <tr key={index}>
                            <td>{index + 1}</td>
                            <td>{item.name}</td>
                            <td>{item.email}</td>
                            <td>{item.mobile}</td>
                            <td>{item.password}</td>
                        </tr>

                ))
                    )}
                </tbody>



            </table>



        </div>

        </div>


      </div>
    </div>
  )
}

export default FormData