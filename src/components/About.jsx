import {
  FaUserTie,
  FaLaptopCode,
  FaGraduationCap
} from "react-icons/fa";


function About() {


  const cards = [

    {
      icon:<FaLaptopCode />,

      title:"Perfil Tecnológico",

      text:
      "Formación en Ingeniería de Sistemas con conocimientos en desarrollo de software, tecnologías web, bases de datos y soporte informático."
    },


    {
      icon:<FaGraduationCap />,

      title:"Experiencia Académica",

      text:
      "Experiencia como auxiliar de docencia universitaria y apoyo en laboratorio de computación, brindando asistencia técnica y académica."
    },


    {
      icon:<FaUserTie />,

      title:"Perfil Profesional",

      text:
      "Profesional responsable, adaptable y comprometido con el aprendizaje continuo, preparado para asumir nuevos retos laborales."
    }

  ];



  return (

    <section

      id="sobre-mi"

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

          Sobre mí

        </h2>





        <div

          className="

          mt-8

          max-w-4xl

          mx-auto

          text-center

          text-lg

          "

        >



          <p

            className="

            text-gray-700

            dark:text-gray-300

            "

          >

            Soy Jose Carlos Terrazas Gutierrez,
            Ingeniero en Sistemas, orientado al desarrollo
            tecnológico, soluciones digitales y educación.

          </p>




          <p

            className="

            mt-4

            text-gray-700

            dark:text-gray-300

            "

          >

            Cuento con formación en desarrollo de software,
            soporte técnico, redes, bases de datos y herramientas
            digitales. Durante mi formación profesional participé
            en proyectos tecnológicos y desarrollé experiencia
            académica como auxiliar de docencia y apoyo en laboratorio
            de computación.

          </p>




          <p

            className="

            mt-4

            text-gray-700

            dark:text-gray-300

            "

          >

            Me caracterizo por mi capacidad de adaptación,
            responsabilidad y aprendizaje rápido, con disposición
            para integrarme a diferentes equipos de trabajo y aportar
            soluciones eficientes.

          </p>



        </div>






        <div

          className="

          grid

          md:grid-cols-3

          gap-6

          mt-12

          "

        >



        {

          cards.map((card,index)=>(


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

                text-3xl

                mb-4

                "

              >

                {card.icon}


              </div>






              <h3

                className="

                text-xl

                font-bold


                text-gray-900

                dark:text-white

                "

              >

                {card.title}


              </h3>






              <p

                className="

                mt-3


                text-gray-600

                dark:text-gray-300

                "

              >

                {card.text}


              </p>





            </div>


          ))

        }



        </div>





      </div>




    </section>

  )

}


export default About;