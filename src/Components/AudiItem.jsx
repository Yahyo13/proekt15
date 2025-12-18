import React from 'react'
import './MercedesItem.css'
import { h1, img } from 'framer-motion/client'
import Item from 'antd/es/list/Item'
export default function MercedesItem({audiCars}) {
    
  let audi_click = ()=>{
    alert("Added to Cart")
  }

  return (
    <div className='container4' id='audi-catalog'>
        <div className='box4'>
   
   <h1 style={{color:`white`, fontSize:`45px`, textAlign:`center`, marginTop:`50px`}}>Audi Catalog</h1>
    <br />
            <div className="box4_cards">
                {
                 audiCars.map((item)=>{
                    return(
                      <div data-aos="flip-right">
                        
                      <div className="cars_sell_card">
                       <div className="for_img">
                       <img src={item.url} alt="" />
                       </div>
                         
                        <h3 style={{color:`white`, position:`relative`, left:`0px`, fontSize: '18px', paddingTop:`10px`}}>{item.name}</h3>
                        <p>{item.category}</p>
                        <h1>{item.price}$</h1>
                        <hr style={{width:`30%`, color: `gray`}} /> 
                        <h4 style={{lineHeight:`15px`}}>Description: <br /> {item.description}</h4>
                          
                        <button onClick={audi_click}>Add to Cart</button>
  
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
