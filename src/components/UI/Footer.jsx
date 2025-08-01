import React from 'react'
import FooterData from '../../api/Footer.json';import { MdPlace } from 'react-icons/md';
import { IoCallSharp } from 'react-icons/io5';

import { TbMailPlus } from 'react-icons/tb';
const Footer = () => {
  const footericon={
    MdPlace:<MdPlace />,
    IoCallSharp:<IoCallSharp />,
    TbMailPlus:<TbMailPlus />
  }
  return (
   <footer className='footer-section'>
    <div className='container grid grid-three-cols'>
      {FooterData.map((data,idx)=>{
        return(
          <div className='footer-contact' key={idx}> 
            <div className='icon'>{footericon[data.icon]}</div>
            <div className='footer-contact-text'>
              <p>{data.title}</p>
              <p>{data.details}</p>
            </div>
          </div>
        )

      })}
    </div>
   </footer>
  )
}

export default Footer
