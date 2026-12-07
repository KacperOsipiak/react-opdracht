import { useState } from 'react';
import menu from '../data.js'
import MenuItem from './MenuItem';
const MenuList = () => {
     const [dishes, setDishes] = useState(menu);
    return ( 
        <section>
            {dishes.map((dish) =>(
                <MenuItem title={dish.title} img={dish.img} desc={dish.desc} price={dish.price} />
            ) )}
        </section>
     );
}
 
export default MenuList;