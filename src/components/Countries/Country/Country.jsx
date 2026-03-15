
import React from 'react';

const Country = ({country}) => {

    const {name} = country;
    console.log(name.common);

    return (
        <div>
            <h2>Country name: {name.common}</h2>
        </div>
    );
};

export default Country;