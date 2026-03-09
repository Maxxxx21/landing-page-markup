import  "./Questions.css";
import { plus }  from "../../assets/index";

function Questions () { 
    return (
        <section className="section-questions">

            <h2 className="heading-of-section">
                WHAT SETS US APART
            </h2>

            <div className="full-block-of-questions">            

                <div className="block-1">   {/*Block 1*/}

                    <h2 className="heading-of-block">
                        What makes us different
                    </h2>

                        <ul className="questions-ul">

                            <li className="question-1-container">

                                <div className="question-1">

                                    <p className="p-text-question-1">
                                        Flexible Game Customization
                                    </p>

                                    <img src={plus} alt="+" class="plus-img-1"/>
                                </div>

                            </li>

                            <li className="question-2-container">

                                <div className="question-2">

                                    <p className="p-text-question-2">
                                        GAMIFICATION WITH ADVANTAGE
                                    </p>

                                    <img src={plus} alt="+" class="plus-img-2"/>
                                </div>
                            </li>

                            <li className="question-3-container">

                                <div className="question-3">
                                    <p className="p-text-question-3">
                                        CONFIGURABLE GAME ARCHITECTURE
                                    </p>

                                    <img src={plus} alt="+" class="plus-img-3"/>
                                </div>
                            </li>

                            <li className="question-4-container">

                                <div className="question-4">
                                    <p className="p-text-question-4">
                                        DESIGNED FOR LOBBY VISIBILITY
                                    </p>

                                    <img src={plus} alt="+" class="plus-img-4"/>
                                </div>
                            </li>


                        </ul>
                </div>

                <div className="block-2">       {/*Block 2*/}

                    <h2 className="heading-of-block">
                        Partner benefits
                    </h2>

                        <ul className="questions-ul">

                            <li className="question-1-container">

                                <div className="question-1">

                                    <p className="p-text-question-1">
                                        24/7 TECHNICAL SUPPORT
                                    </p>

                                    <img src={plus} alt="+" class="plus-img-1"/>
                                </div>

                            </li>

                            <li className="question-2-container">

                                <div className="question-2">

                                    <p className="p-text-question-2">
                                        EXCLUSIVE EARLY ACCESS
                                    </p>

                                    <img src={plus} alt="+" class="plus-img-2"/>
                                </div>
                            </li>

                            <li className="question-3-container">

                                <div className="question-3">
                                    <p className="p-text-question-3">
                                        CREAL-TIME ANALYTICS
                                    </p>

                                    <img src={plus} alt="+" class="plus-img-3"/>
                                </div>
                            </li>

                            <li className="question-4-container">

                                <div className="question-4">
                                    <p className="p-text-question-4">
                                        CUSTOM INTEGRATION
                                    </p>

                                    <img src={plus} alt="+" class="plus-img-4"/>
                                </div>
                            </li>


                        </ul>
                </div>

            </div>

        </section>
    );
};

export default Questions;
