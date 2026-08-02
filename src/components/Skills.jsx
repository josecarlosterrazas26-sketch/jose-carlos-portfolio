import {
  FaCode,
  FaDatabase,
  FaNetworkWired,
  FaLaptopCode,
  FaTools
} from "react-icons/fa";


function Skills() {


  const skills = [

    {
      icon:<FaCode />,

      title:"Desarrollo de Software",

      items:[
        "Python",
        "JavaScript",
        "React",
        "Django",
        "HTML5",
        "CSS3"
      ]

    },


    {
      icon:<FaDatabase />,

      title:"Bases de Datos",

      items:[
        "MySQL",
        "Firebase",
        "Diseño de bases de datos",
        "Gestión de información"
      ]

    },


    {
      icon:<FaNetworkWired />,

      title:"Redes Informáticas",

      items:[
        "Fundamentos Cisco",
        "Redes LAN",
        "Direccionamiento IP",
        "Configuración de equipos"
      ]

    },


    {
      icon:<FaLaptopCode />,

      title:"Soporte Técnico",

      items:[
        "Instalación de sistemas operativos",
        "Mantenimiento preventivo",
        "Diagnóstico de hardware",
        "Configuración de periféricos"
      ]

    },


    {
      icon:<FaTools />,

      title:"Herramientas",

      items:[
        "Git",
        "Bootstrap",
        "Microsoft Office",
        "Google Workspace",
        "Canva"
      ]

    }


  ];



  return (


    <section

      id="habilidades"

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

          Habilidades Técnicas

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

          Conocimientos tecnológicos orientados al desarrollo
          de software, gestión de información, redes y soporte
          informático.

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

          skills.map((skill,index)=>(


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

                mb-4

                "

              >

                {skill.icon}

              </div>






              <h3

                className="

                text-xl

                font-bold


                text-gray-900

                dark:text-white

                "

              >

                {skill.title}

              </h3>






              <ul

                className="

                mt-4

                space-y-2


                text-gray-700

                dark:text-gray-300

                "

              >


              {

                skill.items.map((item,i)=>(


                  <li

                    key={i}

                  >

                    ✓ {item}

                  </li>


                ))

              }


              </ul>





            </div>



          ))

        }



        </div>





      </div>



    </section>


  )

}


export default Skills;