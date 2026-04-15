import { TiThSmallOutline } from "react-icons/ti";
import { MdOutlineFreeBreakfast } from "react-icons/md";
import { LuSoup } from "react-icons/lu";
import { CiBowlNoodles } from "react-icons/ci";
import { GiFullPizza } from "react-icons/gi";
import { GiHamburger } from "react-icons/gi";
import { GiKnifeFork } from "react-icons/gi";


const Categories = [
  {
    id: 1,
    name:"All",
    value:"all",
    icon:<TiThSmallOutline/>
  },
  {
    id: 2,
    name:"Breakfast",
    value:"breakfast",
    icon:<MdOutlineFreeBreakfast/>
  },
  {
    id: 3,
    name:"Soups",
    value:"soups",
    icon:<LuSoup/>
  },
  {
    id: 4,
    name:"Pasta",
    value:"pasta",
    icon:<CiBowlNoodles/>
  },
  {
    id: 5,
    name:"Meals",
    value:"main_course",
    icon:<GiKnifeFork/>
  },
  {
    id: 6,
    name:"Pizza",
    value:"pizza",
    icon:<GiFullPizza/>
  },
  {
    id: 7,
    name:"Burger",
    value:"burger",
    icon:<GiHamburger/>
  }
]
export default Categories;