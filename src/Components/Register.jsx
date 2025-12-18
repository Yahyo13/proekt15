import React, { useState } from 'react';
import './Register.css';

export default function Register() {
  let formdata =()=>{
    alert(`Форма заполнения:
        Ваше имя
        Номер телефона
        Электронная почта
        Дата тест-драйва`)

}

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    date: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault(); // Предотвращаем перезагрузку страницы
    const { name, phone, email, date } = formData;

    if (!name || !phone || !email || !date) {
      alert('Please fill in all fields before submitting the form.');
    } else {
      alert(`Form submitted successfully!
      Name: ${name}
      Phone: ${phone}
      Email: ${email}
      Test Drive Date: ${date}`);
    }
  };

  return (
    <div className="register-container" id="test-drive">
      <div className="register-box">
        <form onSubmit={handleSubmit}>
          <div className="reg_d1">
            <h1 style={{ paddingTop: `140px`, fontSize: `40px`, paddingLeft: `30px` }}>
              You can book a test drive here
            </h1>
            <h2 style={{ paddingTop: `20px`, fontSize: `18px`, paddingLeft: `30px` }}>
              Fill in your phone number, <br />
              email address, and the date of the test drive.

            </h2>
            <button onClick={formdata} className='reg_btn1' style={{marginLeft:`30px`}}>Fill out form</button>
          </div>

          <div className="reg_d2">
            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
            />
            <input
              type="text"
              name="phone"
              placeholder="Enter your phone number"
              value={formData.phone}
              onChange={handleChange}
            />
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
            />
            <input
              type="date"
              name="date"
              placeholder="Select test drive date"
              value={formData.date}
              onChange={handleChange}
            />

            <button type="submit" style={{width:`26%`, height:`45px`, backgroundColor:`green`, border:`none`, color:`white`, borderRadius:`10px`}}>Send</button>
          </div>
        </form>
      </div>
    </div>
  );
}