import {
  FaGithub,
  FaLinkedin
} from "react-icons/fa";

import { personalData } from "../data/portfolioData";


function Footer() {


  const year = new Date().getFullYear();



  return (


    <footer

      className="

      py-10

      px-6


      bg-gray-100

      dark:bg-slate-950


      text-gray-900

      dark:text-white


      border-t

      border-gray-300

      dark:border-white/10


      transition-colors

      duration-500

      "

    >



      <div

        className="

        max-w-6xl

        mx-auto

        text-center

        "

      >




        <h3

          className="

          text-2xl

          font-bold

          "

        >

          {personalData.name}

        </h3>






        <p

          className="

          mt-2


          text-gray-600

          dark:text-gray-400

          "

        >

          Ingeniero en Sistemas | Desarrollo de Software | Tecnología y Educación

        </p>







        <div

          className="

          flex

          justify-center

          gap-6

          mt-6

          "

        >




          <a

            href={personalData.github}

            target="_blank"

            rel="noreferrer"

            className="

            text-gray-700

            dark:text-gray-300


            hover:text-blue-500

            transition

            "

          >

            <FaGithub size={28}/>

          </a>







          <a

            href={personalData.linkedin}

            target="_blank"

            rel="noreferrer"

            className="

            text-gray-700

            dark:text-gray-300


            hover:text-blue-500

            transition

            "

          >

            <FaLinkedin size={28}/>

          </a>





        </div>







        <p

          className="

          mt-8


          text-sm


          text-gray-500

          dark:text-gray-500

          "

        >

          © {year} {personalData.name}. Todos los derechos reservados.

        </p>





      </div>




    </footer>


  )

}


export default Footer;