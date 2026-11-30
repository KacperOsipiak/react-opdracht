import { useEffect } from "react";

const DayQuote = () => {
    const [quote, setQuote] = useState(0);

    useEffect(() => {
  console.log('Component is geladen!');
}, []); 

    const quotes = [
  'Zondag: Rust is ook productiviteit.',
  'Maandag: Een nieuwe week, een nieuwe kans.',
  'Dinsdag: Kleine stappen leiden tot grote resultaten.',
  'Woensdag: Halverwege, blijf doorgaan!',
  'Donderdag: Je bent verder dan je denkt.',
  'Vrijdag: Het weekend is bijna in zicht!',
  'Zaterdag: Geniet van je vrije tijd.',
];

    return ();
}
 
export default DayQuote;