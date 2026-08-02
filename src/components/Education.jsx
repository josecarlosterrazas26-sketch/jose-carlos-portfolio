import { FaGraduationCap } from "react-icons/fa";


function Education() {


  const education = [

    {
      title:"Ingeniería en Sistemas",

      institution:
      "Universidad Autónoma Gabriel René Moreno (UAGRM)",

      status:
      "Título Académico y Título en Provisión Nacional",

      description:
      "Formación profesional orientada al desarrollo de software, tecnologías de información, sistemas computacionales y soluciones digitales."
    },


    {
      title:
      "Diplomado en Educación Superior Basado en Competencias",

      institution:
      "Formación complementaria",

      status:
      "En curso",

      description:
      "Formación enfocada en metodologías educativas, planificación académica y procesos de enseñanza-aprendizaje."
    }

  ];



  return (

    <section

      id="formacion"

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

          Formación Académica

        </h2>




        <p

          className="

          text-center

          mt-4


          text-gray-600

          dark:text-gray-400

          "

        >

          Preparación profesional y formación complementaria
          orientada a tecnología y educación.

        </p>





        <div

          className="

          grid

          md:grid-cols-2

          gap-8

          mt-12

          "

        >



        {

          education.map((item,index)=>(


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

                mb-5

                "

              >

                <FaGraduationCap />

              </div>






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

                mt-3


                text-blue-600

                dark:text-blue-300

                font-semibold

                "

              >

                {item.institution}

              </p>





              <p

                className="

                mt-2


                text-gray-500

                dark:text-gray-400

                "

              >

                {item.status}

              </p>





              <p

                className="

                mt-4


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


export default Education;