import React from 'react'
import './MercedesItem.css'
import { h1, img } from 'framer-motion/client'
import Item from 'antd/es/list/Item'
import { Link } from 'react-router-dom';
export default function MercedesItem({mercedesCars}) {

  let merc_click = ()=>{
    alert("Added to Cart")
  }


  return ( 
    <div className='container4' id='merc-catalog'>
        <div id='box4'>
   
    <h1 style={{color:`white`, fontSize:`45px`, textAlign:`center`, marginTop:`50px`}}>Mercedes-Benz Catalog</h1>
    <br />
            <div className="box4_cards">
                {
                  mercedesCars.map((item)=>{
                    return(
                    
                      <div data-aos="fade-up">
                         <div className="cars_sell_card">
                       <div className="for_img">
                       <img src={item.url} alt="" />
                       </div>
                         
                        <h3 style={{color:`white`, position:`relative`, left:`0px`, fontSize: '18px', paddingTop:`10px`}}>{item.name}</h3>
                        <p>{item.category}</p>
                        <h1>{item.price}$</h1>
                        <hr style={{width:`30%`, color: `gray`}} /> 
                        <h4 style={{lineHeight:`15px`}}>Description: <br /> {item.description}</h4>
                          
                        <button onClick={merc_click}>Add to Cart</button> 
  
                      </div>
                      </div>
                      
                    )
                  })
                }
            </div>
        </div>
    </div>
  )
}
