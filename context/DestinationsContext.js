import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { destinations as initialDestinations } from '../data/destinations';

const DestinationsContext = createContext(null);
const CUSTOM_DESTINATIONS_KEY = '@rota-viva:custom-destinations';
const FAVORITES_KEY = '@rota-viva:favorites';

export function DestinationsProvider({ children }) {
  const [customDestinations, setCustomDestinations] = useState([]);
  const [favoriteIds, setFavoriteIds] = useState([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    async function loadStoredData() {
      try {
        const [storedDestinations, storedFavorites] = await Promise.all([
          AsyncStorage.getItem(CUSTOM_DESTINATIONS_KEY),
          AsyncStorage.getItem(FAVORITES_KEY),
        ]);

        if (storedDestinations) {
          setCustomDestinations(JSON.parse(storedDestinations));
        }

        if (storedFavorites) {
          setFavoriteIds(JSON.parse(storedFavorites));
        }
      } catch (error) {
        console.warn('Nao foi possivel carregar dados salvos.', error);
      } finally {
        setLoaded(true);
      }
    }

    loadStoredData();
  }, []);

  useEffect(() => {
    if (!loaded) return;
    AsyncStorage.setItem(CUSTOM_DESTINATIONS_KEY, JSON.stringify(customDestinations));
  }, [customDestinations, loaded]);

  useEffect(() => {
    if (!loaded) return;
    AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(favoriteIds));
  }, [favoriteIds, loaded]);

  function addDestination(destination) {
    const destinationId = `custom-${Date.now()}`;

    setCustomDestinations((current) => [
      {
        ...destination,
        id: destinationId,
        rating: 4.8,
        distance: 'Novo',
        isCustom: true,
        tips: destination.tips?.length ? destination.tips : ['Destino cadastrado pelo usuario'],
      },
      ...current,
    ]);

    return destinationId;
  }

  function updateDestination(destinationId, updates) {
    setCustomDestinations((current) =>
      current.map((destination) =>
        destination.id === destinationId
          ? { ...destination, ...updates, id: destination.id, isCustom: true }
          : destination
      )
    );
  }

  function deleteDestination(destinationId) {
    setCustomDestinations((current) => current.filter((destination) => destination.id !== destinationId));
    setFavoriteIds((current) => current.filter((id) => id !== destinationId));
  }

  function toggleFavorite(destinationId) {
    setFavoriteIds((current) =>
      current.includes(destinationId)
        ? current.filter((id) => id !== destinationId)
        : [...current, destinationId]
    );
  }

  const destinations = useMemo(
    () => [...customDestinations, ...initialDestinations],
    [customDestinations]
  );

  const value = useMemo(
    () => ({
      destinations,
      favoriteIds,
      loaded,
      addDestination,
      updateDestination,
      deleteDestination,
      toggleFavorite,
    }),
    [destinations, favoriteIds, loaded]
  );

  return (
    <DestinationsContext.Provider value={value}>
      {children}
    </DestinationsContext.Provider>
  );
}

export function useDestinations() {
  const context = useContext(DestinationsContext);

  if (!context) {
    throw new Error('useDestinations must be used inside DestinationsProvider');
  }

  return context;
}
