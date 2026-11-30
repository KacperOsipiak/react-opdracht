import { useState, useEffect } from "react";

const WelcomeMessage = () => {
  const [message, setMessage] = useState(0);

  useEffect(() => {
    let currentTime = new Date();

    let hours = currentTime.getHours();
    let newMessage = "";


 

    if(hours < 12){
        newMessage = "Goedemorgen"
    }
     if(hours > 12){
        newMessage = "Goedemiddag"
    }
     if(hours > 18){
        newMessage = "Goodevening"
    }


    setMessage(newMessage)

  }, []);

  return <section>{message}</section>;
};

export default WelcomeMessage;
