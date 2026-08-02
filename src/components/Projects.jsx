import {
  FaCode,
  FaDatabase,
  FaMapMarkedAlt,
  FaGithub
} from "react-icons/fa";


function Projects() {


  const projects = [

    {
      icon:<FaCode />,

      title:
      "Sistema Web de Gestión Comercial",

      description:
      "Aplicación web orientada a la gestión de procesos comerciales mediante administración de usuarios, inventario, ventas y generación de reportes.",

      technologies:[
        "React",
        "Django",
        "MySQL"
      ],

      status:
      "Proyecto académico",

      github:"#"

    },


    {
      icon:<FaDatabase />,

      title:
      "Sistema Web de Inventarios",

      description:
      "Sistema desarrollado para administrar productos, controlar stock y gestionar información mediante una base de datos.",

      technologies:[
        "Bases de Datos",
        "Backend",
        "Frontend"
      ],

      status:
      "Proyecto académico",

      github:"#"

    },


    {
      icon:<FaCode />,

      title:
      "Plataforma Web de Ventas",

      description:
      "Aplicación web con gestión de productos, pedidos y organización de información comercial.",

      technologies:[
        "JavaScript",
        "HTML",
        "CSS"
      ],

      status:
      "Proyecto académico",

      github:"#"

    },


    {
      icon:<FaMapMarkedAlt />,

      title:
      "Sistema de Información Geográfica (SIG)",

      description:
      "Proyecto orientado al análisis y representación de información geográfica mediante herramientas digitales.",

      technologies:[
        "ArcGIS",
        "Geolocalización",
        "Mapas digitales"
      ],

      status:
      "Proyecto académico",

      github:"#"

    }

  ];



  return (


    <section

      id="proyectos"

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

          Proyectos Académicos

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

          Proyectos desarrollados durante mi formación profesional
          aplicando tecnologías de desarrollo de software y gestión
          de información.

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

          projects.map((project,index)=>(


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

                "

              >

                {project.icon}

              </div>





              <h3

                className="

                text-2xl

                font-bold

                mt-4


                "

              >

                {project.title}

              </h3>





              <p

                className="

                mt-3


                text-gray-600

                dark:text-gray-300

                "

              >

                {project.description}

              </p>






              <div

                className="

                flex

                flex-wrap

                gap-2

                mt-5

                "

              >

              {

                project.technologies.map((tech,i)=>(


                  <span

                    key={i}

                    className="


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

                    {tech}

                  </span>


                ))

              }


              </div>






              <div

                className="

                flex

                justify-between

                items-center

                mt-6

                "

              >



                <span

                  className="

                  text-sm

                  text-gray-500

                  dark:text-gray-400

                  "

                >

                  {project.status}

                </span>





                <a

                  href={project.github}

                  className="

                  flex

                  items-center

                  gap-2


                  text-blue-600

                  dark:text-blue-400


                  hover:underline

                  "

                >

                  <FaGithub/>

                  GitHub

                </a>




              </div>





            </div>



          ))

        }



        </div>





      </div>



    </section>


  )

}


export default Projects;