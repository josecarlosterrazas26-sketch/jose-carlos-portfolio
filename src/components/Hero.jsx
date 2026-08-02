import { motion } from "framer-motion";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { personalData, highlights } from "../data/portfolioData";


function Hero() {

  return (

    <section
      id="inicio"
      className="
      min-h-screen
      flex
      items-center
      justify-center
      px-6
      pt-20

      bg-gradient-to-br
      from-white
      via-blue-50
      to-gray-100

      dark:from-slate-950
      dark:via-blue-950
      dark:to-slate-900

      text-gray-900
      dark:text-white

      transition-colors
      duration-500
      "
    >


      <div className="max-w-5xl text-center">


        <motion.div

          initial={{
            opacity:0,
            y:30
          }}

          animate={{
            opacity:1,
            y:0
          }}

          transition={{
            duration:0.8
          }}

        >


          {/* FOTO TEMPORAL */}

          <div
  className="
  mx-auto
  w-40
  h-40
  rounded-full
  overflow-hidden
  border-4
  border-white
  dark:border-slate-700
  shadow-xl
  "
>

<img

src="/images/perfil.jpg"

alt="Jose Carlos Terrazas"

className="
w-full
h-full
object-cover
"

/>

</div>



          <h1

            className="
            mt-6

            text-4xl
            md:text-6xl

            font-bold

            text-gray-900

            dark:text-white
            "

          >

            {personalData.name}

          </h1>



          <h2

            className="
            mt-3

            text-xl
            md:text-2xl

            text-blue-600

            dark:text-blue-300

            font-semibold
            "

          >

            {personalData.profession}

          </h2>




          <p

            className="
            mt-4

            text-lg

            text-gray-700

            dark:text-gray-300
            "

          >

            {personalData.headline}

          </p>




          <p

            className="
            mt-6

            max-w-3xl

            mx-auto

            text-gray-600

            dark:text-gray-400
            "

          >

            {personalData.about}

          </p>




          {/* BOTONES */}

          <div

            className="
            flex
            flex-wrap
            justify-center
            gap-4

            mt-8
            "

          >


            <a

href="/cv/CV-Jose-Carlos-Terrazas-Gutierrez.pdf"

download

className="
bg-blue-600
hover:bg-blue-700
text-white
px-6
py-3
rounded-lg
"

>

📄 Descargar CV

</a>



            <a

              href="#contacto"

              className="

              border

              border-blue-600

              text-blue-600

              dark:border-blue-300

              dark:text-blue-300

              px-6
              py-3

              rounded-lg

              hover:bg-blue-600

              hover:text-white

              transition

              "

            >

              ✉ Contactarme

            </a>


          </div>





          {/* REDES */}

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

              <FaGithub size={32}/>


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

              <FaLinkedin size={32}/>


            </a>


          </div>




        </motion.div>





        {/* TARJETAS */}

        <div

          className="
          grid

          md:grid-cols-3

          gap-5

          mt-12

          "

        >


        {

          highlights.map((item,index)=>(


            <div

              key={index}

              className="

              p-5

              rounded-xl

              bg-white

              dark:bg-white/10


              shadow-lg

              dark:shadow-none


              backdrop-blur


              transition

              "

            >



              <h3

                className="
                font-bold

                text-xl

                text-gray-900

                dark:text-white

                "

              >

                {item.title}


              </h3>



              <p

                className="
                mt-3

                text-gray-600

                dark:text-gray-300

                "

              >

                {item.description}


              </p>



            </div>


          ))

        }


        </div>




      </div>


    </section>

  )

}


export default Hero;