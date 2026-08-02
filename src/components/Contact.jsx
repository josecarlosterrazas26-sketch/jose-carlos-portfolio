import { useState } from "react";

import {
  FaEnvelope,
  FaPhone,
  FaGithub,
  FaLinkedin
} from "react-icons/fa";

import { personalData } from "../data/portfolioData";


function Contact() {


  const [formData,setFormData] = useState({

    name:"",
    email:"",
    subject:"",
    message:""

  });



  const [sent,setSent] = useState(false);



  const handleChange = (e)=>{


    setFormData({

      ...formData,

      [e.target.name]: e.target.value

    });


  };




  const handleSubmit = (e)=>{

    e.preventDefault();


    setSent(true);


    setFormData({

      name:"",
      email:"",
      subject:"",
      message:""

    });


  };




  return (


    <section

      id="contacto"

      className="

      py-20

      px-6


      bg-gray-100

      dark:bg-slate-900


      text-gray-900

      dark:text-white


      transition-colors

      duration-500

      "

    >



      <div

        className="

        max-w-6xl

        mx-auto

        "

      >




        <h2

          className="

          text-4xl

          font-bold

          text-center

          "

        >

          Contacto

        </h2>






        <p

          className="

          mt-4

          text-center


          text-gray-600

          dark:text-gray-400

          "

        >

          Estoy disponible para nuevas oportunidades laborales,
          proyectos tecnológicos y colaboración profesional.

        </p>






        <div

          className="

          grid

          md:grid-cols-2

          gap-10

          mt-12

          "

        >




          {/* DATOS */}

          <div

            className="

            space-y-6

            "

          >





            <div

              className="

              flex

              items-center

              gap-4

              "

            >

              <FaEnvelope

                className="
                text-blue-600
                dark:text-blue-400
                text-2xl
                "

              />


              <span>

                {personalData.email}

              </span>


            </div>






            <div

              className="

              flex

              items-center

              gap-4

              "

            >

              <FaPhone

                className="
                text-blue-600
                dark:text-blue-400
                text-2xl
                "

              />


              <span>

                {personalData.phone}

              </span>


            </div>







            <a

              href={personalData.linkedin}

              target="_blank"

              rel="noreferrer"

              className="

              flex

              items-center

              gap-4


              hover:text-blue-500

              transition

              "

            >

              <FaLinkedin

                className="
                text-blue-600
                dark:text-blue-400
                text-2xl
                "

              />


              LinkedIn


            </a>







            <a

              href={personalData.github}

              target="_blank"

              rel="noreferrer"

              className="

              flex

              items-center

              gap-4


              hover:text-blue-500

              transition

              "

            >

              <FaGithub

                className="
                text-blue-600
                dark:text-blue-400
                text-2xl
                "

              />


              GitHub


            </a>






          </div>









          {/* FORMULARIO */}


          <form

            onSubmit={handleSubmit}

            className="


            bg-white

            dark:bg-white/10


            rounded-xl


            p-6


            shadow-lg


            dark:shadow-none


            space-y-4

            "

          >





            <input

              type="text"

              name="name"

              placeholder="Nombre completo"

              value={formData.name}

              onChange={handleChange}


              className="

              w-full

              p-3


              rounded-lg


              bg-gray-100

              dark:bg-white/10


              border

              border-gray-300

              dark:border-white/20

              "

              required

            />






            <input

              type="email"

              name="email"

              placeholder="Correo electrónico"

              value={formData.email}

              onChange={handleChange}


              className="

              w-full

              p-3


              rounded-lg


              bg-gray-100

              dark:bg-white/10


              border

              border-gray-300

              dark:border-white/20

              "

              required

            />







            <input

              type="text"

              name="subject"

              placeholder="Asunto"

              value={formData.subject}

              onChange={handleChange}


              className="

              w-full

              p-3


              rounded-lg


              bg-gray-100

              dark:bg-white/10


              border

              border-gray-300

              dark:border-white/20

              "

              required

            />







            <textarea

              name="message"

              rows="5"

              placeholder="Mensaje"

              value={formData.message}

              onChange={handleChange}


              className="

              w-full

              p-3


              rounded-lg


              bg-gray-100

              dark:bg-white/10


              border

              border-gray-300

              dark:border-white/20

              "

              required

            />






            <button

              type="submit"

              className="

              w-full


              bg-blue-600

              hover:bg-blue-700


              text-white


              py-3


              rounded-lg


              transition

              "

            >

              Enviar mensaje

            </button>





            {

              sent && (

                <p

                  className="

                  text-green-600

                  dark:text-green-400

                  text-sm

                  "

                >

                  Mensaje preparado correctamente.

                  Próximamente conectaremos este formulario
                  con correo profesional.

                </p>

              )

            }






          </form>





        </div>





      </div>




    </section>


  )

}



export default Contact;