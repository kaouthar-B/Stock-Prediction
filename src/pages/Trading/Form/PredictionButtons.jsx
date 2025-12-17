import React from 'react';

const PredictionButtons = ({ onLoadData, loading }) => {
    return (
        <div className="buttons-section">
            <h2 className="section-title">Générer des Prédictions</h2>
            <p className="section-description">
                Cliquez sur l'un des boutons ci-dessous pour générer les prédictions futures du marché boursier. Chaque bouton correspond au nombre de jours pour lesquels les prédictions seront calculées.
            </p>
            <div className="buttons-container">
                <button onClick={() => onLoadData('2days')} disabled={loading}>
                    {loading ? 'Chargement...' : 'Prédire 2 jours'}
                </button>
                <button onClick={() => onLoadData('5days')} disabled={loading}>
                    {loading ? 'Chargement...' : 'Prédire 5 jours'}
                </button>
                <button onClick={() => onLoadData('7days')} disabled={loading}>
                    {loading ? 'Chargement...' : 'Prédire 7 jours'}
                </button>
                <button onClick={() => onLoadData('10days')} disabled={loading}>
                    {loading ? 'Chargement...' : 'Prédire 10 jours'}
                </button>
            </div>
        </div>
    );
};

export default PredictionButtons;
