import {
  FaCertificate,
  FaRobot,
  FaChartBar,
  FaShieldAlt,
  FaNetworkWired,
  FaLanguage,
  FaGraduationCap
} from "react-icons/fa";


function Certifications() {


  const certifications = [

    {
      icon:<FaGraduationCap />,

      title:
      "Diplomado en Educación Superior Basado en Competencias",

      institution:
      "Formación profesional",

      duration:
      "En curso"

    },


    {
      icon:<FaRobot />,

      title:
      "Curso de Inteligencia Artificial",

      institution:
      "Formación tecnológica",

      duration:
      "100 horas"

    },


    {
      icon:<FaChartBar />,

      title:
      "Análisis de Datos",

      institution:
      "Formación tecnológica",

      duration:
      "100 horas"

    },


    {
      icon:<FaShieldAlt />,

      title:
      "Hacking Ético",

      institution:
      "Formación tecnológica",

      duration:
      "100 horas"

    },


    {
      icon:<FaNetworkWired />,

      title:
      "Introducción a Redes Cisco",

      institution:
      "Redes e infraestructura",

      duration:
      "Curso especializado"

    },


    {
      icon:<FaLanguage />,

      title:
      "Inglés Técnico",

      institution:
      "Formación complementaria",

      duration:
      "100 horas"

    },


    {
      icon:<FaCertificate />,

      title:
      "Ley Nº 1178 SAFCO",

      institution:
      "Administración pública",

      duration:
      "120 horas"

    },


    {
      icon:<FaLanguage />,

      title:
      "Idioma Quechua",

      institution:
      "Formación complementaria",

      duration:
      "120 horas"

    },


    {
      icon:<FaRobot />,

      title:
      "Inteligencia Artificial Aplicada al Emprendimiento",

      institution:
      "Innovación tecnológica",

      duration:
      "Curso especializado"

    },


    {
      icon:<FaCertificate />,

      title:
      "Marketing Digital para Emprendedores",

      institution:
      "Formación complementaria",

      duration:
      "Curso especializado"

    }


  ];



  return (

    <section

      id="certificaciones"

      className="

      py-20

      px-6


      bg-white

      dark:bg-slate-950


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

          Certificaciones y Diplomados

        </h2>





        <p

          className="

          text-center

          mt-4


          text-gray-600

          dark:text-gray-400


          max-w-3xl

          mx-auto

          "

        >

          Formación complementaria orientada al crecimiento profesional,
          tecnología, educación y actualización constante.

        </p>






        <div

          className="

          grid

          md:grid-cols-2

          lg:grid-cols-3

          gap-6

          mt-12

          "

        >




        {

          certifications.map((item,index)=>(


            <div

              key={index}

              className="


              bg-gray-100

              dark:bg-white/10


              rounded-xl


              p-6


              shadow-lg

              dark:shadow-none


              hover:-translate-y-2


              transition

              duration-300

              "

            >





              <div

                className="

                text-blue-600

                dark:text-blue-400


                text-4xl

                mb-5

                "

              >

                {item.icon}

              </div>






              <h3

                className="

                text-xl

                font-bold

                "

              >

                {item.title}

              </h3>






              <p

                className="

                mt-3


                text-gray-700

                dark:text-gray-300

                "

              >

                {item.institution}

              </p>






              <span

                className="

                inline-block

                mt-4


                bg-blue-100

                dark:bg-blue-600/30


                text-blue-700

                dark:text-blue-200


                px-3

                py-1


                rounded-full


                text-sm

                "

              >

                {item.duration}

              </span>





            </div>


          ))

        }



        </div>





      </div>



    </section>

  )

}


export default Certifications;