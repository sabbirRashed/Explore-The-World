import { use } from "react";
import Country from "./Country/Country";


const Countries = ({ countriesPromiss }) => {

    const countriesData = use(countriesPromiss);
    const countries = countriesData.countries;
        console.log(countries);

    return (
        <div>
            <p>Go outside & Explore the world!</p>
            <h1>Total Countries: {countries.length}</h1>
            {
                countries.map(country => <Country country={country}></Country>)
            }
        </div>
    );
};

export default Countries;