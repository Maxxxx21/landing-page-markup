import "./Matricks.css";

function Matrics () { 
    return (
        <section className="section-matrics">

            <h2 className="h2-heading-matrics">
                Matrics that say more
            </h2>

            <div className="full-container">

                <div className="vertical">

                    <h2 className="h2-vertical">
                        24/7
                    </h2>

                    <h2 className="p-vertical"> {/* tut */}
                        support
                    </h2>
                </div>

                <div className="horizontal">

                    <div className="line-1">

                        <div className="item-1-line-1">
                            <h2 className="h2-item-1-line-1">
                                All major crypto
                            </h2>
                        </div>

                        <div className="item-2-line-1">

                            <div className="item-2-text-container">
                                <h2 className="h2-item-2-line-1">
                                    16+
                                </h2>

                                <p className="p-item-2-line-1">
                                    languages   
                                </p>
                            </div>
                        </div>

                    </div>

                    <div className="line-2">

                        <div className="item-1-line-2">
                            <h2 className="h2-item-1-line-2">
                                Global Fiat Coverage
                            </h2>
                        </div>

                        <div className="item-2-line-2">
                            <h2 className="h2-item-2-line-2">
                                MOBILE FIRST
                            </h2>

                        </div>

                        
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Matrics;