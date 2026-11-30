import { useState, useEffect } from "react";

const PageTimer = () => {
    const [seconds] = useState(0);
    useEffect(() => {
  document.setInterval = `Je bent er al ${seconds} seconden!`;
}, [seconds]);


    return ( <p>Je bent al {seconds} seconden op deze pagina.</p>
 );
}
 
export default PageTimer;