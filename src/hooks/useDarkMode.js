import { useEffect, useState } from "react";


function useDarkMode() {

  const [darkMode, setDarkMode] = useState(() => {

    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {
      return true;
    }

    return false;

  });



  useEffect(() => {

    const html = document.documentElement;


    if (darkMode) {

      html.classList.add("dark");

      localStorage.setItem(
        "theme",
        "dark"
      );


    } else {


      html.classList.remove("dark");

      localStorage.setItem(
        "theme",
        "light"
      );


    }


  }, [darkMode]);



  return {
    darkMode,
    setDarkMode
  };


}


export default useDarkMode;