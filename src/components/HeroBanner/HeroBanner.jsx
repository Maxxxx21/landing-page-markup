import "./HeroBanner.css";

function HeroBanner() { 
    return (
        

            <section className="hero-banner">

                <div className="banner-background">

                    <div className="content-frame">

                        <div className="title-group">
                            <h2>MAKE CONTROL.<br />DOMINATE.<br />SCALE REVENUE.</h2>
                                {/* MAKE CONTROL.
                                DOMINATE.
                                SCALE REVENUE.
                            </h2> */}
                        </div>

                        <div className="description-text">
                            <p>
                                Dominator Play is a performance-focused game studio that builds 
                                scalable games to help operators boost engagement, 
                                retention, and revenue.
                            </p>
                        </div>

                        <button className="action-btn">
                            Dominate now
                        </button>
                    </div>
                </div>
                
            </section>

    )
}

export default HeroBanner;