import { useEffect } from "react";

const DayQuote = () => {
    const [quote, setQuote] = useState(0);

        const quotes = [
  'Zondag: Rust is ook productiviteit.',
  'Maandag: Een nieuwe week, een nieuwe kans.',
  'Dinsdag: Kleine stappen leiden tot grote resultaten.',
  'Woensdag: Halverwege, blijf doorgaan!',
  'Donderdag: Je bent verder dan je denkt.',
  'Vrijdag: Het weekend is bijna in zicht!',
  'Zaterdag: Geniet van je vrije tijd.',
];


    useEffect(() => {
 let day = new Date().getDate()

 //maak een variabel getQuotes. 
 let quotes = getQuotes;
 // Roep de array op en tussen de [] van de array plaats je day
 
}, []); 


    return ();
}
 
export default DayQuote;