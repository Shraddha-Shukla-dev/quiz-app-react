// controllers/quizController.js

const db = require('../../Config/Config'); //importing db config
const quizModel = require('../../Models/quizModel');
const pool = require('../../Config/Config');

const getQuestions = async (req, res) => {
     const level = req.query.level;
     const language = req.query.language;

    // You should add validation here to ensure 'level' is provided and valid (e.g., 'easy', 'medium', 'hard')
    if (!level) {
        return res.status(400).json({ message: 'Level and Language parameter is required.' });
    }

    try {
        // 1. Call the Model to get the data (SQL implemented inside the model)
        // Pass the validated 'level' variable to your model function
        const questionData = await quizModel.getQuestions(level,language); 

        if (!questionData || questionData.length === 0) {
            //  Send 404 and STOP if no data is returned
            return res.status(404).json({ message: 'No questions found for the specified level.' });
        }

        // 3. SUCCESS PATH: Send the final JSON response (Resolves the request)
        // You MUST use the variable where the data is stored: 'questionData'
        return res.status(200).json(questionData); // <-- FIX IS HERE: Use 'questionData' instead of 'rows'

    } catch (error) {
        // Log the internal server/DB error
        console.error('Controller Error:', error.message);
        
        // Send 500 and STOP
        return res.status(500).json({ 
            message: 'An internal server error occurred while fetching questions.' 
        });
    }
};

const compareAnswer =async (req, res) => {
    // Data received from the React frontend
    const { question_id, selected_option,level ,language} = req.body;

    // --- Critical Validation ---
    if (!question_id || !selected_option) {
        // Send 400 and STOP
        return res.status(400).json({ 
            message: 'Missing question_id or selected_option in request.' 
        });
    }

    try {
        // 1. Call the Model to get the data (SQL implemented inside the model)
        const questionData = await quizModel.getCorrectAnswerDetails(question_id,level,language); 

        if (!questionData) {
            return res.status(404).json({ message: 'Question not found.' });
        }

        // 2. Comparison Logic (Business Logic)
        const isCorrect = (`${selected_option}`.endsWith(`${questionData.correct_option}`));

        // 3. SUCCESS PATH: Send the final JSON response (Resolves the request)
        return res.status(200).json({
            isCorrect: isCorrect,
            explanation: questionData.explanation,
            correctAnswer: questionData.correct_option // Send back the correct option
        });

    } catch (error) {
        // Log the internal server/DB error
        console.error('Controller Error:', error.message);
        
        // Send 500 and STOP
        return res.status(500).json({ 
            message: 'An internal server error occurred while processing the answer.' 
        });
    }
};

module.exports={
getQuestions,
compareAnswer,
}
