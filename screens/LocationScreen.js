import { useState } from 'react';
import { ActivityIndicator, Alert, Linking, StyleSheet, Text, View } from 'react-native';
import * as Location from 'expo-location';
import { Ionicons } from '@expo/vector-icons';

import AppButton from '../components/AppButton';
import SectionHeader from '../components/SectionHeader';
import { colors, radius, shadow, spacing } from '../constants/theme';

export default function LocationScreen() {
  const [loading, setLoading] = useState(false);
  const [coords, setCoords] = useState(null);
  const [address, setAddress] = useState(null);

  async function handleGetLocation() {
    setLoading(true);

    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permissao negada', 'Ative a permissao de localizacao para usar o GPS.');
        return;
      }

      const current = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });

      setCoords(current.coords);

      const places = await Location.reverseGeocodeAsync({
        latitude: current.coords.latitude,
        longitude: current.coords.longitude,
      });

      setAddress(places[0] || null);
    } catch (error) {
      Alert.alert('Erro no GPS', 'Nao foi possivel obter sua localizacao agora.');
    } finally {
      setLoading(false);
    }
  }

  function openMaps() {
    if (!coords) return;
    const url = `https://www.google.com/maps/search/?api=1&query=${coords.latitude},${coords.longitude}`;
    Linking.openURL(url);
  }

  const addressLabel = address
    ? `${address.street || 'Rua nao identificada'}, ${address.city || address.subregion || 'cidade nao identificada'}`
    : 'Toque no botao para obter o endereco aproximado.';

  return (
    <View style={styles.screen}>
      <View style={styles.content}>
        <SectionHeader
          title="Geolocalizacao"
          subtitle="Use o GPS do dispositivo para capturar coordenadas, converter em endereco aproximado e abrir no mapa."
        />

        <View style={styles.mapCard}>
          <View style={styles.pin}>
            <Ionicons name="navigate" size={36} color="#FFFFFF" />
          </View>
          <Text style={styles.mapTitle}>Localizacao atual</Text>
          <Text style={styles.address}>{addressLabel}</Text>

          {coords ? (
            <View style={styles.coordBox}>
              <Text style={styles.coordLabel}>Latitude</Text>
              <Text style={styles.coordValue}>{coords.latitude.toFixed(6)}</Text>
              <Text style={styles.coordLabel}>Longitude</Text>
              <Text style={styles.coordValue}>{coords.longitude.toFixed(6)}</Text>
            </View>
          ) : null}

          {loading ? <ActivityIndicator color={colors.primary} style={styles.loader} /> : null}

          <View style={styles.actions}>
            <AppButton
              title={coords ? 'Atualizar GPS' : 'Obter localizacao'}
              icon="locate-outline"
              onPress={handleGetLocation}
            />
            <AppButton
              title="Abrir no mapa"
              icon="map-outline"
              variant="ghost"
              onPress={openMaps}
            />
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: spacing.md,
  },
  mapCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
    alignItems: 'center',
    ...shadow,
  },
  pin: {
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  mapTitle: {
    color: colors.ink,
    fontSize: 24,
    fontWeight: '900',
  },
  address: {
    color: colors.muted,
    lineHeight: 21,
    textAlign: 'center',
    marginTop: spacing.sm,
  },
  coordBox: {
    alignSelf: 'stretch',
    marginTop: spacing.lg,
    padding: spacing.md,
    borderRadius: radius.sm,
    backgroundColor: colors.background,
  },
  coordLabel: {
    color: colors.muted,
    fontWeight: '800',
    fontSize: 12,
    marginTop: spacing.xs,
  },
  coordValue: {
    color: colors.ink,
    fontSize: 18,
    fontWeight: '900',
  },
  loader: {
    marginTop: spacing.md,
  },
  actions: {
    alignSelf: 'stretch',
    gap: spacing.sm,
    marginTop: spacing.lg,
  },
});
