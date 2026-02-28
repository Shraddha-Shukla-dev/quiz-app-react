import { useParams, Link } from "react-router-dom"
import { Form } from "react-bootstrap";
import { useState, useEffect, useCallback } from "react";
import ProgressBar from "../progressBar/ProgressBar";
import { faCheckCircle, faTimesCircle } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import axios from "axios";

export const QuizComponent = () => {

    const { language, level } = useParams();  //get the language and level

    // --- State Management ---
    const [questions, setQuestions] = useState([]);
    const [error, setError] = useState(null);
    const [answers, setAnswers] = useState({});
    const [questionFeedback, setQuestionFeedback] = useState({});
    const [score, setScore] = useState(0);

    // --- Pagination State ---
    const [currentPage, setCurrentPage] = useState(1);
    const questionsPerPage = 10;

    // Derived values
    const totalQuestions = questions.length;
    const totalPages = Math.ceil(totalQuestions / questionsPerPage);
    const startIndex = (currentPage - 1) * questionsPerPage;
    const currentQuestions = questions.slice(startIndex, startIndex + questionsPerPage);
    const completedCount = Object.keys(answers).length;


    // 2. DATA FETCHING: Re-fetch whenever language or level changes
    useEffect(() => {
        // Reset state and page when new quiz is loaded
        setQuestions([]);
        setAnswers({});
        setQuestionFeedback({});
        setCurrentPage(1);
        setError(null);

        // Construct dynamic URL using language and level
        // Backend expects level in format 'level1', so we prepend 'level'
        const fetchUrl = `http://localhost:3000/api/quiz/${language}quiz?level=level${level}&language=${language}`;

        fetch(fetchUrl)
            .then(response => {
                if (!response.ok) { throw new Error(`HTTP error! status: ${response.status}`); }
                return response.json();
            })
            .then(data => {
                setQuestions(data);
            })
            .catch(e => {
                setError(`Could not fetch ${language.toUpperCase()} Level ${level} questions.`);
                console.error("Fetching error:", e);
            });

        // Dependency array ensures the fetch runs whenever the URL params change
    }, [language, level]);


    // comparing answers
    const fetchComparisonData = useCallback(async (question_id, selectedOption) => {
        try {
            const response = await axios.post('http://localhost:3000/api/quiz/compareanswer', {
                question_id: question_id,
                selected_option: selectedOption,
                // Pass dynamic context to the backend
                level: `level${level}`,
                language: language
            });
            const { isCorrect, explanation, correctAnswer } = response.data;
            return { isCorrect, explanation, correctAnswer };

        } catch (error) {
            console.error("Error submitting answer:", error);
            throw error;
        }
    }, [language, level]); // Dependency array includes language and level


    // 4. MAIN ANSWER HANDLER
    const handleAnswerSelection = async (question_id, selectedOption) => {
        // Prevent re-answering
        if (questionFeedback[question_id]?.submitted) return;

        // Store the selected answer key temporarily
        setAnswers(prevAnswers => ({
            ...prevAnswers,
            [question_id]: selectedOption
        }));

        try {
            const data = await fetchComparisonData(question_id, selectedOption);

            // Store the comparison data permanently
            setQuestionFeedback(prevFeedback => ({
                ...prevFeedback,
                [question_id]: { ...data, submitted: true, error: null }
            }));

            if(data.isCorrect){
                setScore(score + 1)
            }

        } catch (error) {
            // Store error feedback permanently
            setQuestionFeedback(prevFeedback => ({
                ...prevFeedback,
                [question_id]: { submitted: true, error: 'Failed to process answer.' }
            }));
        }
    };


    const mapOptions = (question) => {
        // ... (Your original mapOptions implementation) ...
        return [
            { key: `q${question.question_id}-OA`, text: question.option_a },
            { key: `q${question.question_id}-OB`, text: question.option_b },
            { key: `q${question.question_id}-OC`, text: question.option_c },
            { key: `q${question.question_id}-OD`, text: question.option_d },
        ];
    };

    const renderIcon = (question_id, optionKey) => {
        // ... (Your original renderIcon implementation) ...
        const userSelected = answers[question_id] === optionKey;
        const feedbackData = questionFeedback[question_id];

        if (userSelected && feedbackData && feedbackData.submitted) {
            if (feedbackData.error) return null;
            return feedbackData.isCorrect
                ? <FontAwesomeIcon icon={faCheckCircle} className="ml-2 text-success" />
                : <FontAwesomeIcon icon={faTimesCircle} className="ml-2 text-danger" />;
        }
        return null;
    };

    const handleNextPage = () => { if (currentPage < totalPages) setCurrentPage(prevPage => prevPage + 1); };
    const handlePrevPage = () => { if (currentPage > 1) setCurrentPage(prevPage => prevPage - 1); };
    // ----------------------------------------------------



    return (
        <div className="shadow-lg p-5 m-3 rounded **vh-100**"  id="#">
            <div className="container-lg h-100">
                
                <h3 className="text-capitalize text-secondary text-center my-3">Score : {score}</h3>
                <ProgressBar
                    answeredCount={completedCount}
                    totalQuestions={totalQuestions}
                />

                <h3 className="text-capitalize text-secondary text-center my-3">{language} Quiz</h3>

                {/* 5. LEVEL NAVIGATION LINKS: Dynamic based on current language */}
                <nav aria-label="Level navigation">
                    <ul className="pagination justify-content-center">
                        {/* Level 1 Link */}
                        <li className={`page-item ${level === '1' ? 'active' : ''}`}>
                            <Link className="page-link" to={`/${language}/1`}>Level 1</Link>
                        </li>
                        {/* Level 2 Link */}
                        <li className={`page-item ${level === '2' ? 'active' : ''}`}>
                            <Link className="page-link" to={`/${language}/2`}>Level 2</Link>
                        </li>
                        {/* Level 3 Link */}
                        <li className={`page-item ${level === '3' ? 'active' : ''}`}>
                            <Link className="page-link" to={`/${language}/3`}>Level 3</Link>
                        </li>
                    </ul>
                </nav>

                {error && <p className="text-danger">{error}</p>}

                {/* Conditional Rendering of Questions/Loading Spinner */}
                {totalQuestions > 0 ? (
                    <>
                        {/* Map over the questions for the current page */}
                        {currentQuestions.map((q, index) => {
                            const currentQuestionFeedback = questionFeedback[q.question_id];
                            const questionIsAnswered = !!answers[q.question_id];
                            const absoluteQuestionNumber = startIndex + index + 1;

                            return (
                                <div key={q.question_id}>
                                    {/* Question Card Display Logic (Your original code) */}
                                    <div className="custom-card p-2 my-2">
                                        <div className="card-body">
                                            <h5>Question {absoluteQuestionNumber}</h5>
                                            <p>{q.question_text}</p>

                                            <div className=' d-flex flex-column m-3 flex-md-row gap-3'>
                                                {mapOptions(q).map((option) => (
                                                    <div key={option.key} className="d-flex align-items-center">
                                                        <Form>
                                                            <Form.Check inline
                                                                name={`q-${q.question_id}`}
                                                                label={option.text}
                                                                type="radio"
                                                                id={`qr-${q.question_id}-${option.key}`}
                                                                value={option.key}
                                                                checked={answers[q.question_id] === option.key}
                                                                onChange={(e) => handleAnswerSelection(q.question_id, e.target.value)}
                                                                disabled={questionIsAnswered}
                                                            />
                                                        </Form>
                                                        {renderIcon(q.question_id, option.key)}
                                                    </div>
                                                ))}
                                            </div>

                                            {/* PERSISTENT FEEDBACK DISPLAY (Your original code) */}
                                            {currentQuestionFeedback && currentQuestionFeedback.submitted && (
                                                <div
                                                    className={`mt-3 p-2 rounded ${currentQuestionFeedback.error ? 'bg-warning-subtle border border-warning' : currentQuestionFeedback.isCorrect ? 'bg-success-subtle border border-success' : 'bg-danger-subtle border border-danger'}`}
                                                >
                                                    {currentQuestionFeedback.error ? (
                                                        <p className="text-danger">Error: {currentQuestionFeedback.error}</p>
                                                    ) : (
                                                        <>
                                                            <strong>{currentQuestionFeedback.isCorrect ? 'Correct!' : 'Incorrect.'}</strong>
                                                            <p>{currentQuestionFeedback.explanation}</p>
                                                            {!currentQuestionFeedback.isCorrect && (
                                                                <p>The correct answer was: <strong>{currentQuestionFeedback.correctAnswer}</strong></p>
                                                            )}
                                                        </>
                                                    )}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            );
                        })}

                        {/* Pagination Controls */}
                        <div className="d-flex justify-content-between mt-4 align-items-center">
                            <button className="btn btn-secondary" onClick={handlePrevPage} disabled={currentPage === 1}>
                                Previous
                            </button>
                            <span className="text-secondary">
                                Page {currentPage} of {totalPages} ({totalQuestions} questions total)
                            </span>
                            <a href="##">
                                <button className="btn btn-secondary" onClick={handleNextPage} disabled={currentPage === totalPages}>
                                    Next
                                </button>
                            </a>
                        </div>
                    </>
                ) : (
                    !error &&
                    <div className="d-flex justify-content-center">
                        <div className="spinner-grow text-light" role="status">
                            <span className="visually-hidden">Loading...</span>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};