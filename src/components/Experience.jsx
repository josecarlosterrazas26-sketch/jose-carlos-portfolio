import {
  FaUniversity,
  FaLaptopCode
} from "react-icons/fa";


function Experience() {


  const experiences = [

    {

      icon:<FaUniversity />,

      title:
      "Auxiliar de Docencia Universitaria",

      company:
      "Universidad Autónoma Gabriel René Moreno",

      date:
      "Experiencia académica",

      description:
      "Participación en procesos académicos universitarios brindando apoyo a estudiantes, orientación en actividades prácticas y acompañamiento en procesos de enseñanza-aprendizaje."

    },


    {

      icon:<FaLaptopCode />,

      title:
      "Apoyo Técnico - Laboratorio de Sala de Cómputo",

      company:
      "Universidad Autónoma Gabriel René Moreno",

      date:
      "Gestión 2024",

      description:
      "Mantenimiento preventivo y correctivo de equipos informáticos, instalación y configuración de sistemas operativos, instalación de programas, diagnóstico de fallas y asistencia técnica a docentes y estudiantes."

    }

  ];



  return (


    <section

      id="experiencia"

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

          Experiencia Profesional y Académica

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

          Experiencia desarrollada durante mi formación profesional,
          combinando conocimientos tecnológicos, soporte informático
          y apoyo académico.

        </p>






        <div

          className="

          mt-12

          space-y-8

          "

        >



        {

          experiences.map((item,index)=>(



            <div

              key={index}

              className="


              flex

              flex-col

              md:flex-row


              gap-6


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

                flex

                items-start

                justify-center


                text-blue-600

                dark:text-blue-400


                text-4xl

                "

              >

                {item.icon}


              </div>






              <div

                className="

                flex-1

                "

              >





                <h3

                  className="

                  text-2xl

                  font-bold


                  text-gray-900

                  dark:text-white

                  "

                >

                  {item.title}

                </h3>






                <p

                  className="

                  mt-2


                  text-blue-600

                  dark:text-blue-300


                  font-semibold

                  "

                >

                  {item.company}

                </p>






                <p

                  className="

                  mt-1


                  text-sm


                  text-gray-500

                  dark:text-gray-400

                  "

                >

                  {item.date}

                </p>






                <p

                  className="

                  mt-4


                  text-gray-700

                  dark:text-gray-300

                  leading-relaxed

                  "

                >

                  {item.description}

                </p>





              </div>





            </div>




          ))

        }



        </div>





      </div>




    </section>


  )

}



export default Experience;