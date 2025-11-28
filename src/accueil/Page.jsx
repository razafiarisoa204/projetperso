import React from 'react';
import Accueil from './Accueil';
import Service from './Service';
import Objectif from './Objectif';
import Apropos from './Apropos';
import Footer from './Footer';

function Page() {
    return (
        <div>
            <Accueil />
            <Service />
            <Objectif />
            <Apropos />
            <Footer />
        </div>
    );
}

export default Page;