
import React, { useEffect, useState } from 'react';
import axios from 'axios';

const ValentineCard = ({ userData, onBack }) => {
    const [status, setStatus] = useState('generating');
    const [error, setError] = useState('');
    const [downloadUrl, setDownloadUrl] = useState(null);

    useEffect(() => {
        const generateGame = async () => {
            try {
                // Determine API URL based on environment
                const baseUrl = (import.meta.env.VITE_API_URL || 'http://localhost:3000').replace(/\/$/, '');
                const apiUrl = `${baseUrl}/generate`;

                const response = await axios.post(apiUrl, userData, {
                    responseType: 'blob', // Important for handling file downloads
                    headers: { 'Content-Type': 'application/json' }
                });

                const url = window.URL.createObjectURL(new Blob([response.data]));
                setDownloadUrl(url);
                setStatus('completed');
            } catch (err) {
                console.error(err);
                const errorMessage = err.response?.data?.error || err.message || 'Generation failed';
                setError(errorMessage);
                setStatus('error');
            }
        };

        generateGame();
    }, [userData]);

    return (
        <div className="card-container glass-card fade-in">
            {status === 'generating' && (
                <div className="status-container">
                    <h2>Crafting Magic...</h2>
                    <p>Our AI is designing your custom game.</p>
                    <div className="loader"></div>
                    <p className="status-note">This might take about 10-20 seconds.</p>
                </div>
            )}

            {status === 'completed' && (
                <div className="status-container">
                    <h2 className="success-text">Done! 💌</h2>
                    <p>Your game is ready to play.</p>
                    <a href={downloadUrl} download="valentine-game.html" className="btn-primary">
                        Download Game 💘
                    </a>
                    <div style={{ marginTop: '1.5rem' }}>
                        <button onClick={onBack} className="btn-secondary">
                            Create Another
                        </button>
                    </div>
                </div>
            )}

            {status === 'error' && (
                <div className="status-container">
                    <h2 className="error-text">Oops! 💔</h2>
                    <p>Something went wrong: {error}</p>
                    <button onClick={onBack} className="btn-secondary" style={{ marginTop: '1rem' }}>
                        Try Again
                    </button>
                </div>
            )}


        </div>
    );
};

export default ValentineCard;
