import React, { useEffect } from 'react'
import './Main.css'
import AOS from "aos";
import "aos/dist/aos.css";
export default function CarsCatalog({ scrollToMain5 }) {

  useEffect(() => {
    AOS.init({
      duration: 800, // animation speed
      delay: 2,    // delay before animation
      once: false     // animate only once
    });
  
    AOS.refresh(); // refresh after init
  }, []);



  return (
    <div className='container' style={{paddingTop: '100px'}} id='container'>
      
    

    

      <div className="main" style={{display: 'flex', justifyContent: 'center', paddingRight: `500px`, marginTop: '50px'}}>
      <div className="left">
            <div className="rating">
               
                
            

            </div>

            
        </div>
  


      <div className="diagonal-wrapper">

        <div className="ch1">
           
              <img src="./s.png" alt="" />
                <h1>Wide Selection</h1>
                <p>We offer a diverse range of vehicles to <br />suit every preference and budget.</p>
           
        </div>

        <div className="ch1">
           
              <img src="./s2.png" alt="" />
                <h1>Quality Assurance</h1>
                <p>All our cars undergo rigorous inspections <br />to ensure top-notch quality and reliability.</p>
           
        </div>

        


        <div className="ch1">
            <img src="./s3.png" alt="" />
                <h1>Exceptional Service</h1>
                <p>Our dedicated team is committed to providing <br />you with an outstanding rental experience.</p>
        </div>
        </div>


        

      

      </div>


    
   


   
   



    

    
    
   
      </div>
  )

  
}
