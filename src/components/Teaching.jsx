import {
  FaChalkboardTeacher,
  FaLaptopCode,
  FaUsers,
  FaBookOpen
} from "react-icons/fa";


function Teaching() {


  const activities = [

    {

      icon:<FaChalkboardTeacher />,

      title:
      "Auxiliar de Docencia Universitaria",

      description:
      "Participación en actividades académicas universitarias, brindando apoyo a estudiantes y acompañamiento en procesos de aprendizaje."

    },


    {

      icon:<FaLaptopCode />,

      title:
      "Capacitación Tecnológica",

      description:
      "Apoyo en contenidos relacionados con informática, herramientas digitales, desarrollo de software y tecnologías de información."

    },


    {

      icon:<FaUsers />,

      title:
      "Orientación Académica",

      description:
      "Capacidad para explicar conceptos técnicos, resolver dudas y acompañar a estudiantes en actividades prácticas."

    },


    {

      icon:<FaBookOpen />,

      title:
      "Material Educativo",

      description:
      "Elaboración y apoyo en recursos académicos para actividades prácticas y formación tecnológica."

    }


  ];



  return (


    <section

      id="educacion"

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

          Experiencia Educativa

        </h2>





        <p

          className="

          mt-4

          text-center


          text-gray-600

          dark:text-gray-400


          max-w-3xl

          mx-auto

          "

        >

          Experiencia orientada a la enseñanza, capacitación tecnológica
          y apoyo académico en áreas relacionadas con informática.

        </p>






        <div

          className="

          grid

          md:grid-cols-2

          gap-6

          mt-12

          "

        >




        {

          activities.map((item,index)=>(



            <div

              key={index}

              className="


              bg-white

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

                mb-4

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


export default Teaching;