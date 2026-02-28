import { useNavigate } from 'react-router-dom'; 

export const Quiz = () => { 

    const navigate = useNavigate(); 

    const handleSelectLanguage = (language) => {
        navigate(`/${language}/1`); 
    };

    return (
        <div className="shadow-lg p-5 m-3 rounded vh-100">
            <div className="container-lg my-5 p-4 h-100">
                <div className="d-flex justify-content-evenly">
                    {/* HTML Card */}
                    <div className="card w-25 card-bg shadow-lg p-3 mb-5 bg-body-tertiary rounded">
                        <div className="card-body">
                            <h5 className="card-title card-text-color text-primary">HTML</h5>
                            <p className="card-text">With supporting text below as a natural lead-in to additional content.</p>
                            
                            <button 
                                type='button' 
                                className='btn btn-outline-primary btn-lg' 
                                onClick={() => handleSelectLanguage('html')} // Triggers navigation to /html/1
                            >
                                Take Quiz
                            </button>
                        </div>
                    </div>

                    {/* CSS Card */}
                    <div className="card w-25 card-bg shadow-lg p-3 mb-5 bg-body-tertiary rounded">
                        <div className="card-body">
                            <h5 className="card-title card-text-color text-primary">Css</h5>
                            <p className="card-text">With supporting text below as a natural lead-in to additional content.</p>
                            
                            <button 
                                type='button' 
                                className='btn btn-outline-primary btn-lg' 
                                onClick={() => handleSelectLanguage('css')} // Triggers navigation to /css/1
                            >
                                Take Quiz
                            </button>
                        </div>
                    </div>

                    {/* JavaScript Card */}
                    <div className="card w-25 card-bg shadow-lg p-3 mb-5 bg-body-tertiary rounded">
                        <div className="card-body">
                            <h5 className="card-title card-text-color text-primary">Javascript</h5>
                            <p className="card-text">With supporting text below as a natural lead-in to additional content.</p>
                            
                            <button 
                                type='button' 
                                className='btn btn-outline-primary btn-lg' 
                                onClick={() => handleSelectLanguage('javascript')} // Triggers navigation to /javascript/1
                            >
                                Take Quiz
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}