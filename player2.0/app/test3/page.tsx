"use client";
import React, { useState, useEffect } from 'react';

function DataFetcher() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // 1. Définir une fonction asynchrone à l'intérieur
    const fetchData = async () => {
      try {
        setLoading(true);
        // 2. Utiliser await pour attendre la réponse
        const response = await fetch('https://example.com');
        
        if (!response.ok) {
          throw new Error('Erreur réseau');
        }
        
        const result = await response.json();
        // 3. Mettre à jour l'état
        setData(result);
      } catch (error) {
       // setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    // 4. Appeler la fonction
    fetchData();
  }, []); // Tableau vide = exécution une seule fois au montage

  if (loading) return <p>Chargement...</p>;
  if (error) return <p>Erreur : {error}</p>;

  return (
    <div>
      <h1>Données :</h1>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
}

export default DataFetcher;
