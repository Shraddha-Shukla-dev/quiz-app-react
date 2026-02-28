// models/quizModel.js

const db = require('../Config/Config'); // ⬅Your database connection
const pool = require('../../backend/Config/Config')

const quizModel = {
    /**
     * Fetches the correct answer and explanation from the 'questions' table.
     * @param {string} questionId - The ID of the question.
     * @returns {object | null} - Object containing correct_option and explanation, or null if not found.
     */
    getCorrectAnswerDetails: async (questionId, level,language) => {
        let sql = '';
        if(language === "html") {
            if (level === "level1") {
            sql = `
            SELECT 
                correct_option, 
                explanation 
            FROM htmlQuestions 
            WHERE question_id = ?
        `;
        } else if (level === "level2") {
            sql = `
            SELECT 
                correct_option, 
                explanation 
            FROM htmlquestionslevel2 
            WHERE question_id = ?
        `;
        } else if (level === "level3") {
            sql = `
            SELECT 
                correct_option, 
                explanation 
            FROM htmlquestionslevel3
            WHERE question_id = ?
        `;
        }
        }
        else if (language === "css") {
            if (level === "level1") {
            sql = `
            SELECT 
                correct_option, 
                explanation 
            FROM cssQuestions 
            WHERE question_id = ?
        `;
        } else if (level === "level2") {
            sql = `
            SELECT 
                correct_option, 
                explanation 
            FROM cssquestionslevel2 
            WHERE question_id = ?
        `;
        } else if (level === "level3") {
            sql = `
            SELECT 
                correct_option, 
                explanation 
            FROM cssquestionslevel3
            WHERE question_id = ?
        `;
        }
        }


        try {
            // Execute the SQL query
            const [rows] = await db.query(sql, [questionId]);

            if (rows.length === 0) {
                return null; // Question not found
            }

            // Return clean object using snake_case properties
            return rows[0];

        } catch (error) {
            console.error('SQL Query Error:', error);
            // Re-throw to be caught by the controller
            throw new Error('Failed to retrieve question details.');
        }
    },

    getQuestions: async (level, language) => {
        let sql = '';
        if (language === "html") {
            if (level === "level1") {
                sql = `
            SELECT 
                *
            FROM htmlQuestions 
        `;
            } else if (level === "level2") {
                sql = `
            SELECT 
                *
            FROM htmlquestionslevel2 
        `;
            } else if (level === "level3") {
                sql = `
            SELECT 
                *
            FROM htmlquestionslevel3
        `;
            }
        }
        else if (language === "css") {
            if (level === "level1") {
                sql = `
            SELECT 
                *
            FROM cssquestions 
        `;
            } else if (level === "level2") {
                sql = `
            SELECT 
                *
            FROM cssquestionslevel2 
        `;
            } else if (level === "level3") {
                sql = `
            SELECT 
                *
            FROM cssquestionslevel3
        `;
            }
        }
        else if (language === "js") {
            if (level === "level1") {
                sql = `
            SELECT 
                *
            FROM jsquestions 
        `;
            } else if (level === "level2") {
                sql = `
            SELECT 
                *
            FROM jsquestionslevel2 
        `;
            } else if (level === "level3") {
                sql = `
            SELECT 
                *
            FROM jsquestionslevel3
        `;
            }
        }

        try {
            // Execute the SQL query
            const [rows] = await pool.query(sql);

            // 2. SUCCESS PATH: Send the data back as a JSON response (resolves the request)
            // if (rows.length === 0) {
            //     // Optional: Send 204 No Content if no data is found, or 200 with an empty array
            //     return res.status(200).json([]);
            // }

            return rows; // ⬅️ THIS RESOLVES THE PENDING STATE

        } catch (error) {
            // 3. FAILURE PATH: Log the error and send a 500 response (resolves the request)
            console.error("Database query failed:", error);

            return res.status(500).json({
                message: "An internal server error occurred while fetching HTML questions.",
                error: error.message // Optionally send error message for debugging (remove in production)
            });
        }
    }

};


module.exports = quizModel;