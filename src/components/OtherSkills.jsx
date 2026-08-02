import {
  FaCar,
  FaLeaf,
  FaIdCard,
  FaPlane,
  FaBriefcase
} from "react-icons/fa";


function OtherSkills() {


  const areas = [

    {

      icon:<FaCar />,

      title:"Área Automotriz",

      items:[

        "Diagnóstico de fallas mecánicas",

        "Mantenimiento preventivo y correctivo",

        "Resolución de problemas",

        "Trabajo orientado a objetivos"

      ]

    },


    {

      icon:<FaLeaf />,

      title:"Área Agropecuaria",

      items:[

        "Agricultura",

        "Manejo y cuidado de ganado",

        "Actividades productivas"

      ]

    }


  ];




  const information = [

    {

      icon:<FaIdCard />,

      text:"Licencia de conducir Categoría A"

    },


    {

      icon:<FaPlane />,

      text:"Disponibilidad para viajar"

    },


    {

      icon:<FaBriefcase />,

      text:"Disponibilidad para trabajo a tiempo completo"

    }


  ];





  return (


    <section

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

          Otros Conocimientos y Competencias

        </h2>





        <p

          className="

          text-center

          mt-4


          text-gray-600

          dark:text-gray-400

          "

        >

          Conocimientos complementarios adquiridos mediante experiencia
          práctica y formación personal.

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

          areas.map((area,index)=>(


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

                {area.icon}

              </div>





              <h3

                className="

                text-2xl

                font-bold

                "

              >

                {area.title}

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

                area.items.map((item,i)=>(

                  <li key={i}>

                    ✓ {item}

                  </li>

                ))

              }


              </ul>





            </div>



          ))

        }



        </div>






        <div

          className="

          grid

          md:grid-cols-3

          gap-6

          mt-10

          "

        >




        {

          information.map((item,index)=>(


            <div

              key={index}

              className="


              bg-blue-50

              dark:bg-blue-600/20


              rounded-xl


              p-5


              flex

              items-center

              gap-4


              text-gray-800

              dark:text-white


              "

            >



              <div

                className="

                text-blue-600

                dark:text-blue-300


                text-2xl

                "

              >

                {item.icon}

              </div>




              <p>

                {item.text}

              </p>




            </div>



          ))

        }




        </div>





      </div>




    </section>


  )

}


export default OtherSkills;