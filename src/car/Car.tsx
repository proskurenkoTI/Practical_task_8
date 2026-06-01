import Navbar from "../components/Navbar";
import PathLink from "./components/PathLink";
import CarCard from "./components/CarCard";
import {galleryCars} from "../data/carData";
import {useParams} from 'react-router-dom';
import Footer from "../components/Footer";
function Car() {
    const {id} = useParams();
    const itemid = galleryCars[Number(id) - 1];
    return (
        <div>
            <Navbar active="1"/>
            <PathLink name={itemid.title}/>
            <CarCard img={itemid.img} title={itemid.title} description={itemid.description} />
            <Footer />
        </div>
    )
}
export default Car;