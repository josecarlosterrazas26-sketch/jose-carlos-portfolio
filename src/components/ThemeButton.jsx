import {
  FaMoon,
  FaSun
} from "react-icons/fa";


import useDarkMode from "../hooks/useDarkMode";


function ThemeButton(){


  const {
    darkMode,
    setDarkMode
  } = useDarkMode();



  const changeTheme = () => {

    setDarkMode(!darkMode);

  };



  return (

    <button

      onClick={changeTheme}

      aria-label="Cambiar modo de color"

      className="
      text-gray-300
      hover:text-blue-400
      transition
      "

    >

      {
        darkMode
        ?
        <FaSun size={22}/>
        :
        <FaMoon size={22}/>
      }


    </button>

  );


}


export default ThemeButton;