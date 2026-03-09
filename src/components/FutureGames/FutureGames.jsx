import "./FutureGames.css";
import { comingGame, cowboyGame } from "../../assets";

function FutureGames () {
    return (
        <section className="section-games">

            <div className="block-games">

                <h2 className="h2-block">
                    Upcoming Releases
                </h2>

                <ul className="game-cards-line-1-ul">
                    
                    <li className="game-1">
                        <a href="/game-1" className="game-1-a">
                            <img src={comingGame} alt="Upcoming Game" className="game-1-img"/>
                        </a> 
                    </li>

                    <li className="game-2">
                        <a href="/game-2"className="game-2-a">
                            <img src={cowboyGame} alt="Cowboy Game" className="game-2-img"/>
                        </a> 
                    </li>

                    <li className="game-3">
                        <a href="/game-3" className="game-3-a">
                            <img src={comingGame} alt="Upcoming Game" className="game-3-img"/>
                        </a> 
                    </li>

                </ul>

                <ul className="game-cards-line-2-ul">

                    <li className="game-4">
                        <a href="/game-4" className="game-4-a">
                            <img src={comingGame} alt="Upcoming Game" className="game-4-img"/>
                        </a> 
                    </li>

                    <li className="game-5">
                        <a href="/game-5" className="game-5-a">
                            <img src={comingGame} alt="Upcoming Game" className="game-5-img"/>
                        </a> 
                    </li>

                    <li className="card-6">
                       
                       <div className="text-container">

                            <p className="p-text-container">
                                Stay Ahead of the Curve
                            </p>

                            <button className="btn-summon-us">
                                Summon Us
                            </button>

                       </div>
                    </li>

                </ul>

            </div>


        </section>
    );
};

export default FutureGames;