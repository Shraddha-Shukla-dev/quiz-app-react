import React, { useState, useEffect } from 'react';
// Assuming you have imported Bootstrap CSS in your main file

function ProgressBar({ answeredCount, totalQuestions }) {
    // Calculate the percentage completion
    // The current question index is 0-based, so we use (index + 1) for the numerator.
    const completedCount = answeredCount;
    // Ensure totalQuestions is not zero to avoid division by zero
    const percentage = totalQuestions > 0 
        ? Math.round((completedCount / totalQuestions) * 100) 
        : 0;

    return (
        <div className="progress-container my-4">
            {/* Display the percentage text */}
            <p className="text-center text-secondary mb-1">
                Question {answeredCount} of {totalQuestions} ({percentage}%)
            </p>

            {/* Bootstrap Progress Bar */}
            <div className="progress" style={{ height: '25px' }}>
                <div
                    className="progress-bar progress-bar-striped bg-success"
                    role="progressbar"
                    style={{ width: `${percentage}%` }}
                    aria-valuenow={percentage}
                    aria-valuemin="0"
                    aria-valuemax="100"
                >
                    {/* Optional: Display the percentage inside the bar */}
                    {percentage > 5 ? `${percentage}%` : ''} 
                </div>
            </div>
        </div>
    );
}

export default ProgressBar;