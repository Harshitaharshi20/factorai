import { useState } from 'react';
import axiosInstance from '../api/axios';

export default function Dashboard() {
    const [text, setText] = useState('');
    const [result, setResult] = useState(null);

    const handleAnalyze = async () => {
        try {
            const res = await axiosInstance.post('/api/analyze', { text });
            setResult(res.data);
        } catch (error) {
            console.error('Analysis failed', error);
        }
    };

    return (
        <div style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
            <h1>FactorAI Dashboard</h1>
            <textarea
                rows={5}
                cols={50}
                placeholder="Enter text to analyze for misinformation..."
                value={text}
                onChange={(e) => setText(e.target.value)}
            />
            <br />
            <button onClick={handleAnalyze} style={{ marginTop: '1rem', padding: '0.5rem 1rem' }}>
                Analyze
            </button>

            {result && (
                <div style={{ marginTop: '2rem', padding: '1rem', border: '1px solid #ccc' }}>
                    <h3>Analysis Results</h3>
                    <p><strong>Misinformation Score:</strong> {result.misinfoScore}</p>
                    <p><strong>Coordination Score:</strong> {result.coordinationScore}</p>
                </div>
            )}
        </div>
    );
}
