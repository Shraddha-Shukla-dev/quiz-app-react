import { Link } from 'react-router-dom';
import { Quiz } from '../Quiz/Quiz';
import { Button } from 'bootstrap';

export const Home = () => {
    return (
        <div className="shadow-lg p-5 m-3 rounded **vh-100**">
            <div className="container-lg my-5 p-4 h-100">
                <p className="fst-italic fs-1 h1 text-xl-center text-white">
                    Learn to code from basic
                </p>
                <p className="fst-italic fs-3 h1 text-xl-center m-4 text-white">
                    with confidence
                </p>
                <p className="fst-italic fs-3 h1 text-xl-center m-4 text-white">
                    You can take a quiz to test your coding language knowlege.
                </p>
                <div className="d-grid  col-2 mx-auto p-3">
                    <Link to="/quiz">
                        <button type='button' className='btn btn-outline-secondary btn-lg' >Take Quiz</button>
                    </Link>
                </div>
            </div>
        </div>
    )
}