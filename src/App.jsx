
import './App.css'
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from 'react';

import Main2 from './Components/Main2';




import MercedesItem from './Components/MercedesItem';
import AudiItem from './Components/AudiItem';
import BmwItem from './Components/BmwItem';


import BmwCarousel from './Components/BmwCarousel';
import CarsCatalog from './Components/CarsCatalog';
import { Link, Route, Routes } from 'react-router-dom';


import Register from './Components/Register';
import Footer from './Components/footer';





function App() {

  const mercedesCars = [
    {
      id:`1`,
      url:`https://i.pinimg.com/1200x/71/f6/0e/71f60ef50bbf93b4dabd1227ebfdb359.jpg`,
      name: "Mercedes-Benz A-Class",
      price: 35000,
      category: "Hatchback",
      description: "Compact premium hatchback with modern technology and efficient engines."
    },
    { id:`2`,
      url:`https://i.pinimg.com/736x/14/2e/52/142e52c0370aa039c22d8a768b097884.jpg`,
      name: "Mercedes-Benz C-Class",
      price: 45000,
      category: "Sedan",
      description: "Elegant business sedan offering high comfort and advanced safety features."
    },
    { id:`3`,
       url:`https://i.pinimg.com/736x/69/e1/b1/69e1b171c3025a892f75c760dc33c1b9.jpg`,
      name: "Mercedes-Benz E-Class",
      price: 60000,
      category: "Sedan",
      description: "Classic executive sedan with spacious interior and innovative systems."
    },
    { id:`4`,url:`https://i.pinimg.com/1200x/84/ed/79/84ed790d57f0d6f8d96998afb406e564.jpg`,
      name: "Mercedes-Benz S-Class",
      price: 110000,
      category: "Sedan",
      description: "Flagship luxury sedan, symbol of innovation and ultimate comfort."
    },
    {id:`5`, url:`https://i.pinimg.com/1200x/26/bd/15/26bd15a2dca1f1a01c8f8f9c77270dd6.jpg`,
      name: "Mercedes-Benz CLA",
      price: 42000,
      category: "Coupe-Sedan",
      description: "Stylish compact four-door coupe with dynamic design and sporty character."
    },
    { id:`6`, url:`https://images.cdn.autocar.co.uk/sites/autocar.co.uk/files/styles/gallery_slide/public/mercedes-benz-cls_1_0.jpg?itok=l-Vjn80x`,
      name: "Mercedes-Benz CLS",
      price: 75000,
      category: "Coupe-Sedan",
      description: "Elegant four-door coupe focusing on design and premium equipment."
    },
    { id:`7`, url:`https://i.pinimg.com/1200x/39/3c/e6/393ce6494237346544357104c0257a06.jpg`,
      name: "Mercedes-Benz GLA",
      price: 42000,
      category: "SUV",
      description: "Compact crossover with high ground clearance and modern driver assistance systems."
    },
    { id:`8`, url:`https://i.pinimg.com/1200x/5a/84/6b/5a846b420526b24d9bbae9b4e7900f4a.jpg`,
      name: "Mercedes-Benz GLC",
      price: 55000,
      category: "SUV",
      description: "Mid-size SUV with spacious cabin and excellent handling."
    },
    {id:`9`, url:`https://i.pinimg.com/1200x/2b/cd/c6/2bcdc66add24dcea467cc074e841afa3.jpg`,
      name: "Mercedes-Benz GLE",
      price: 75000,
      category: "SUV",
      description: "Large premium SUV with rich equipment and optional 7-seat configuration."
    },
    { id:`10`, url:`https://i.pinimg.com/1200x/6a/b3/f0/6ab3f060abf1dfb44897cc61670bf320.jpg`,
      name: "Mercedes-Benz GLS",
      price: 95000,
      category: "SUV",
      description: "Flagship luxury SUV combining space, comfort, and advanced technology."
    },
    { id:`11`, url:`https://i.pinimg.com/736x/e3/94/93/e39493ad6f5cbaf5dff7aea81e0609e1.jpg`,
      name: "Mercedes-Benz G-Class",
      price: 130000,
      category: "Off-Roader",
      description: "Legendary off-road vehicle with iconic design and outstanding capabilities."
    },
    {id:`12`, url:`https://i.pinimg.com/1200x/62/9e/c3/629ec3a34c80f3627cd9b4e9272765d4.jpg `,
      name: "Mercedes-Benz AMG GT",
      price: 140000,
      category: "Sports Car",
      description: "High-performance sports car with powerful engine and aggressive styling."
    }
  ];
  

  const audiCars = [
    {
      url:`https://i.pinimg.com/1200x/3b/82/ac/3b82ac734fb023e43ee76a08630b0206.jpg`,
      name: "Audi A3",
      price: 35000,
      category: "Hatchback",
      description: "Compact premium hatchback with efficient engines and modern infotainment."
    },
    {      url:`https://i.pinimg.com/736x/6f/7a/a3/6f7aa3bb8fa815fad725caf1aff88345.jpg`,
      name: "Audi A4",
      price: 43000,
      category: "Sedan",
      description: "Stylish mid-size sedan offering dynamic performance and high-quality interior."
    },
    {      url:`https://i.pinimg.com/1200x/a9/82/52/a982521804be3023aed4443bf2e2c075.jpg`,
      name: "Audi A6",
      price: 60000,
      category: "Sedan",
      description: "Executive sedan with spacious cabin, advanced driver assistance, and refined design."
    },
    {      url:`https://i.pinimg.com/1200x/65/98/0e/65980e59385472edbcc2276875ae16fd.jpg`,
      name: "Audi A8",
      price: 95000,
      category: "Sedan",
      description: "Luxury flagship sedan with cutting-edge technology and ultimate comfort."
    },
    {      url:`https://i.pinimg.com/736x/2f/b8/ec/2fb8ecac7b2f14bb3f92b3db466fdab9.jpg`,
      name: "Audi Q3",
      price: 42000,
      category: "SUV",
      description: "Compact SUV with sporty design, practical interior, and advanced safety systems."
    },
    {      url:`https://i.pinimg.com/1200x/25/86/0f/25860f7e01a3c3a0392a65265ba5eb9d.jpg`,
      name: "Audi Q5",
      price: 55000,
      category: "SUV",
      description: "Popular mid-size SUV combining versatility, premium features, and smooth handling."
    },
    {      url:`https://i.pinimg.com/1200x/06/ec/ec/06ecec99975f0e89189c07f9bfda6f69.jpg`,
      name: "Audi Q7",
      price: 75000,
      category: "SUV",
      description: "Large luxury SUV with three rows of seats, advanced tech, and powerful engines."
    },
    {      url:`https://i.pinimg.com/736x/07/fe/b5/07feb5412d6246c06ed2dc06a0467c6c.jpg`,
      name: "Audi Q8",
      price: 85000,
      category: "SUV-Coupe",
      description: "Sporty SUV-coupe with bold design, premium interior, and strong performance."
    },
    {      url:`https://i.pinimg.com/1200x/74/3d/ef/743def373175dec9c712f233a7c5bd80.jpg`,
      name: "Audi R8",
      price: 160000,
      category: "Sports Car",
      description: "High-performance supercar with V10 engine and iconic design."
    }
  ];
  

  const bmwCars = [
    {url:`https://www.bmw.co.nz/content/dam/bmw/common/all-models/m-series/m135i/2024/navigation/bmw-1-series-m135-xdrive-modelfinder.png`,
      name: "BMW 1 Series",
      price: 35000,
      category: "Hatchback",
      description: "Compact premium hatchback with sporty handling and efficient engines."
    },
    {url:`https://hips.hearstapps.com/hmg-prod/images/2025-bmw-3-series-109-66562dcbe3d2b.jpg?crop=0.792xw%3A0.668xh%3B0.0689xw%2C0.192xh&resize=2048%3A%2A`,
      name: "BMW 3 Series",
      price: 42000,
      category: "Sedan",
      description: "Iconic sports sedan offering dynamic driving experience and advanced technology."
    },
    { url:`https://i.pinimg.com/1200x/92/03/42/920342055693178b4f46199af5aeb551.jpg`,
      name: "BMW 5 Series",
      price: 60000,
      category: "Sedan",
      description: "Executive sedan combining luxury, comfort, and powerful performance."
    },
    {url:`https://i.pinimg.com/736x/a0/20/3e/a0203ee18d3c31149804be5670a3ee31.jpg`,
      name: "BMW 7 Series",
      price: 95000,
      category: "Sedan",
      description: "Luxury flagship sedan with cutting-edge innovations and ultimate comfort."
    },
    {url:`https://i.pinimg.com/1200x/eb/69/cd/eb69cda9dc03596673a6d6b3decf6cb2.jpg`,
      name: "BMW X1",
      price: 42000,
      category: "SUV",
      description: "Compact SUV with premium features, versatile interior, and efficient engines."
    },
    {url:`https://i.pinimg.com/736x/10/13/c9/1013c94c39aec6391f050ad15d546c13.jpg`,
      name: "BMW X3",
      price: 55000,
      category: "SUV",
      description: "Popular mid-size SUV offering sporty handling and spacious cabin."
    },
    {url:`https://i.pinimg.com/1200x/31/e0/fd/31e0fd98ed0a6407e2f057efe1a9e505.jpg`,
      name: "BMW X5",
      price: 75000,
      category: "SUV",
      description: "Luxury SUV with advanced technology, strong performance, and optional 7 seats."
    },
    {url:`https://i.pinimg.com/736x/fd/32/2c/fd322c26a6c63d058ebd04c47755878b.jpg`,
      name: "BMW X7",
      price: 95000,
      category: "SUV",
      description: "Large luxury SUV with three rows of seats and premium comfort."
    },
    {url:`https://i.pinimg.com/1200x/92/03/42/920342055693178b4f46199af5aeb551.jpg`,
      name: "BMW i8",
      price: 140000,
      category: "Sports Car",
      description: "Futuristic hybrid sports car with striking design and innovative technology."
    }
  ];
  
  

  return (
    <>
           <header>

            <div className="header_d">
            <img src="https://stylemixthemes.com/motors/_nuxt/img/24f8681.webp" alt="" />
           
            
              {/* <a href="#bmw-catalog">Bmw Cars</a>
              <a href="#audi-catalog">Audi Cars</a> */}
              <a href="#container">About</a>
              <a href="#merc-catalog">Cars Catalog</a>
              <a href="#test-drive">Book Test Drive</a>
            </div>
            
        </header>

<h1 style={{fontSize:`40px`, paddingTop:`100px`, textAlign:`center`}}>Why choose us?</h1>
      <CarsCatalog/>
      <Main2/>
      <BmwCarousel/>
 
    <MercedesItem mercedesCars={mercedesCars}/>


    <AudiItem audiCars={audiCars}/>


    
    <BmwItem bmwCars={bmwCars}/>

                

    <Register/>            

                <Footer/>
    </>
  )
} 

export default App
