import React from 'react';

export class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false };
    }

    static getDerivedStateFromError() {
        return { hasError: true };
    }

    componentDidCatch(error, errorInfo) {
        console.error('BreakLab UI error:', error, errorInfo);
    }

    handleReset = () => {
        this.setState({ hasError: false });
        window.location.href = '/';
    };

    render() {
        if (this.state.hasError) {
            return (
                <div
                    style={{
                        maxWidth: '520px',
                        margin: '4rem auto',
                        padding: '2.2rem 1.6rem',
                        textAlign: 'center',
                        background: '#ffffff',
                        borderRadius: '22px',
                        border: '1px solid rgba(90, 60, 40, 0.14)',
                        boxShadow: '0 14px 36px rgba(90, 60, 40, 0.08)'
                    }}
                >
                    <h2 style={{ fontFamily: "'Playfair Display', serif", color: '#4e1220', marginBottom: '0.7rem' }}>
                        Ocurrió un pequeño inconveniente
                    </h2>
                    <p style={{ color: '#6b4e3f', fontSize: '0.95rem', lineHeight: 1.5, marginBottom: '1.4rem' }}>
                        Recarga o vuelve al inicio para seguir explorando nuestros productos personalizados y figuras 3D.
                    </p>
                    <button
                        type="button"
                        onClick={this.handleReset}
                        style={{
                            padding: '0.8rem 1.6rem',
                            borderRadius: '999px',
                            border: 'none',
                            background: 'linear-gradient(135deg, #6f1a30 0%, #4e1020 100%)',
                            color: '#ffffff',
                            fontWeight: 700,
                            cursor: 'pointer'
                        }}
                    >
                        Volver al inicio
                    </button>
                </div>
            );
        }

        return this.props.children;
    }
}
