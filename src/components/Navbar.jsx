import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import ThemeButton from "./ThemeButton";


function Navbar() {


  const [open, setOpen] = useState(false);



  const links = [

    {name:"Inicio", href:"#inicio"},

    {name:"Sobre mí", href:"#sobre-mi"},

    {name:"Experiencia", href:"#experiencia"},

    {name:"Formación", href:"#formacion"},

    {name:"Habilidades", href:"#habilidades"},

    {name:"Proyectos", href:"#proyectos"},

    {name:"Certificaciones", href:"#certificaciones"},

    {name:"Contacto", href:"#contacto"},


  ];



  return (


    <nav

      className="

      fixed

      top-0

      w-full

      z-50


      bg-slate-950/80

      backdrop-blur-md


      border-b

      border-white/10

      "

    >




      <div

        className="

        max-w-7xl

        mx-auto


        px-6

        py-4


        flex

        justify-between

        items-center

        "

      >




        {/* LOGO */}


        <a

          href="#inicio"

          className="

          flex

          items-center

          gap-3

          "

        >



          <div

            className="

            w-11

            h-11


            rounded-full


            bg-blue-600


            flex

            items-center

            justify-center


            font-bold

            text-white

            text-lg

            "

          >

            JC


          </div>





          <div className="hidden md:block">


            <h1 className="text-white font-bold">

              Jose Carlos

            </h1>


            <p className="text-blue-300 text-sm">

              Ingeniero en Sistemas

            </p>


          </div>


        </a>







        {/* MENU DESKTOP */}



        <div

          className="

          hidden

          lg:flex

          items-center

          gap-6

          "

        >



        {

          links.map((link,index)=>(


            <a

              key={index}

              href={link.href}

              className="

              text-gray-300

              hover:text-blue-400

              transition

              text-sm

              "

            >

              {link.name}


            </a>


          ))


        }



        <ThemeButton />



        </div>







        {/* BOTON MOBILE */}



        <button

          className="

          lg:hidden

          text-white

          text-xl

          "

          onClick={()=>setOpen(!open)}

        >



          {

            open

            ?

            <FaTimes/>

            :

            <FaBars/>

          }



        </button>




      </div>








      {/* MENU MOBILE */}



      {

        open && (


          <div


            className="

            lg:hidden


            px-6

            pb-6


            flex

            flex-col


            gap-5


            bg-slate-950


            "

          >



          {

            links.map((link,index)=>(


              <a


                key={index}


                href={link.href}


                onClick={()=>setOpen(false)}


                className="

                text-gray-300

                hover:text-blue-400

                transition

                "

              >

                {link.name}


              </a>


            ))

          }






          <div

            className="

            pt-4

            border-t

            border-white/10

            "

          >


            <ThemeButton />


          </div>




          </div>


        )

      }




    </nav>


  )

}


export default Navbar;