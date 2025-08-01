import React from 'react'

const Contact = () => {
  const handleFormSubmit=(formData)=>{

    const formInputData= Object.fromEntries(formData.entries())
    console.log(formInputData);
  }
  return (
    <section className='section-contact'>
    <h2 className='container-title'>Contact Us</h2>
    <div className='contact-wrapper conatainer'>
    <form action={handleFormSubmit} method='POST' className='contact-form'>
      <input type="text" 
      className='form-control'
      required
      autoComplete='off'
      placeholder='Enter your name'
      name='username'
      />
      <input type="email" name="email"
      className='form-control'
      placeholder='Enter your email'
      required
      autoComplete='off'
      />
      <textarea name="message" 
      rows="10"
      placeholder='Enter your message'
      required
      autoComplete='off'
      className='form-control'
      ></textarea>
      <button type='submit' value='send'>Send</button>
    </form>
    </div>
    </section>
  )
}

export default Contact
