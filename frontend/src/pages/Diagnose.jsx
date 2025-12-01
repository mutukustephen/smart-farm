import React, { useState, useRef } from 'react';
import { Camera, Upload, CheckCircle, AlertOctagon, X, ChevronRight, Loader2, Image as ImageIcon } from 'lucide-react';
import { api } from '../services/api';

const Diagnose = () => {
    const [analyzing, setAnalyzing] = useState(false);
    const [result, setResult] = useState(null);
    const [recommendation, setRecommendation] = useState(null);
    const [preview, setPreview] = useState(null);
    const [file, setFile] = useState(null);
    const [error, setError] = useState(null);
    const fileInputRef = useRef(null);

    const handleFileSelect = (e) => {
        const selectedFile = e.target.files[0];
        if (selectedFile) {
            setFile(selectedFile);
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreview(reader.result);
            };
            reader.readAsDataURL(selectedFile);
        }
    };

    const triggerFileUpload = () => {
        fileInputRef.current.click();
    };

    const handleScan = async () => {
        if (!preview || !file) {
            triggerFileUpload();
            return;
        }

        setAnalyzing(true);
        setResult(null);
        setRecommendation(null);
        setError(null);

        try {
            await new Promise(resolve => setTimeout(resolve, 2000)); // Simulate processing
            const diagnosis = await api.diagnosePlant(file);
            setResult(diagnosis);

            if (diagnosis.diagnosis !== 'Healthy') {
                const rec = await api.getRecommendations(diagnosis.diagnosis);
                setRecommendation(rec);
            }
        } catch (err) {
            console.error("Error diagnosing:", err);
            setError("Failed to connect to the AI system. Please ensure the backend is running.");
        } finally {
            setAnalyzing(false);
        }
    };

    const reset = () => {
        setResult(null);
        setPreview(null);
        setFile(null);
        setRecommendation(null);
        setError(null);
    };

    return (
        <div className="container" style={{ maxWidth: '600px', margin: '0 auto' }}>
            <header style={{ textAlign: 'center', marginBottom: '30px' }}>
                <h1>New Diagnosis</h1>
                <p>Take a clear photo of the affected plant leaf.</p>
            </header>

            <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileSelect}
                accept="image/*"
                style={{ display: 'none' }}
            />

            {error && (
                <div className="card" style={{ background: '#fef2f2', color: 'var(--danger)', marginBottom: '20px', border: '1px solid var(--danger)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <AlertOctagon size={24} />
                        <p style={{ color: 'var(--danger)', margin: 0 }}>{error}</p>
                    </div>
                </div>
            )}

            {!result && (
                <div className="card" style={{ padding: '40px 20px', textAlign: 'center', border: '2px dashed #cbd5e1', background: 'var(--bg-main)' }}>
                    {preview ? (
                        <div style={{ marginBottom: '30px', position: 'relative' }}>
                            <img
                                src={preview}
                                alt="Preview"
                                style={{
                                    width: '100%',
                                    maxHeight: '300px',
                                    objectFit: 'cover',
                                    borderRadius: '12px',
                                    boxShadow: 'var(--shadow-md)'
                                }}
                            />
                            <button
                                onClick={() => setPreview(null)}
                                style={{
                                    position: 'absolute',
                                    top: '10px',
                                    right: '10px',
                                    background: 'rgba(0,0,0,0.5)',
                                    color: 'white',
                                    border: 'none',
                                    borderRadius: '50%',
                                    width: '32px',
                                    height: '32px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    cursor: 'pointer'
                                }}
                            >
                                <X size={16} />
                            </button>
                        </div>
                    ) : (
                        <div
                            onClick={triggerFileUpload}
                            style={{
                                width: '160px',
                                height: '160px',
                                background: 'white',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                margin: '0 auto 30px',
                                cursor: 'pointer',
                                boxShadow: 'var(--shadow-md)',
                                transition: 'transform 0.2s',
                                position: 'relative'
                            }}
                            className="scan-btn"
                        >
                            <Camera size={64} color="var(--primary)" />
                        </div>
                    )}

                    <h3 style={{ marginBottom: '10px' }}>
                        {analyzing ? 'Analyzing Crop...' : (preview ? 'Ready to Scan' : 'Tap to Upload Photo')}
                    </h3>

                    {!preview && <p style={{ marginBottom: '30px' }}>Ensure good lighting and focus.</p>}

                    {preview ? (
                        <button
                            className="btn btn-primary btn-block"
                            onClick={handleScan}
                            disabled={analyzing}
                        >
                            {analyzing ? (
                                <>
                                    <Loader2 size={20} className="spin" style={{ animation: 'spin 1s linear infinite' }} />
                                    Analyzing...
                                </>
                            ) : (
                                <>
                                    <CheckCircle size={20} />
                                    Start Diagnosis
                                </>
                            )}
                        </button>
                    ) : (
                        <button className="btn btn-secondary btn-block" onClick={triggerFileUpload}>
                            <ImageIcon size={20} /> Select from Gallery
                        </button>
                    )}

                    <style>{`
            @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
          `}</style>
                </div>
            )}

            {result && (
                <div className="card" style={{ overflow: 'hidden', padding: 0 }}>
                    <div style={{
                        background: result.diagnosis === 'Healthy' ? 'var(--success)' : 'var(--danger)',
                        padding: '30px',
                        color: 'white',
                        textAlign: 'center'
                    }}>
                        {result.diagnosis === 'Healthy' ? (
                            <CheckCircle size={64} style={{ marginBottom: '16px' }} />
                        ) : (
                            <AlertOctagon size={64} style={{ marginBottom: '16px' }} />
                        )}
                        <h2 style={{ color: 'white', marginBottom: '8px' }}>{result.diagnosis}</h2>
                        <div style={{
                            display: 'inline-block',
                            background: 'rgba(255,255,255,0.2)',
                            padding: '4px 12px',
                            borderRadius: '20px',
                            fontSize: '0.9rem'
                        }}>
                            {Math.round(result.confidence * 100)}% Confidence
                        </div>
                    </div>

                    <div style={{ padding: '24px' }}>
                        {recommendation ? (
                            <>
                                <h3 style={{ marginBottom: '16px' }}>Recommended Action</h3>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                                    <div style={{ display: 'flex', gap: '16px', padding: '16px', background: 'var(--bg-main)', borderRadius: '12px' }}>
                                        <div style={{ minWidth: '4px', background: 'var(--primary)', borderRadius: '2px' }} />
                                        <div>
                                            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: '600' }}>Product</span>
                                            <p style={{ fontWeight: '600' }}>{recommendation.product}</p>
                                        </div>
                                    </div>

                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                                        <div style={{ padding: '16px', background: 'var(--bg-main)', borderRadius: '12px' }}>
                                            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: '600' }}>Dosage</span>
                                            <p style={{ fontWeight: '600' }}>{recommendation.dosage}</p>
                                        </div>
                                        <div style={{ padding: '16px', background: 'var(--bg-main)', borderRadius: '12px' }}>
                                            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: '600' }}>Timing</span>
                                            <p style={{ fontWeight: '600' }}>{recommendation.timing}</p>
                                        </div>
                                    </div>

                                    <div style={{ padding: '16px', background: '#fef2f2', borderRadius: '12px', color: 'var(--danger)' }}>
                                        <strong>Safety:</strong> {recommendation.safety}
                                    </div>
                                </div>
                            </>
                        ) : (
                            <p style={{ textAlign: 'center' }}>No treatment needed. Keep up the good work!</p>
                        )}

                        <button
                            className="btn btn-secondary btn-block"
                            style={{ marginTop: '30px' }}
                            onClick={reset}
                        >
                            Scan Another Plant
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Diagnose;
