import { FaWhatsapp } from "react-icons/fa";

import { personalData } from "../data/portfolioData";


function WhatsAppButton(){


  const number = personalData.phone.replace(/\D/g,'');



  return (

    <a

      href={`https://wa.me/${number}`}

      target="_blank"

      rel="noreferrer"

      className="

      fixed

      bottom-6

      right-6


      w-16

      h-16


      rounded-full


      bg-green-500

      hover:bg-green-600


      flex

      items-center

      justify-center


      text-white


      shadow-xl


      z-50


      transition

      "

    >

      <FaWhatsapp size={35}/>

    </a>

  )

}


export default WhatsAppButton;