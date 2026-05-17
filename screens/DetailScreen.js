import { useState } from 'react';
import { Alert, Image, Linking, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Location from 'expo-location';

import AppButton from '../components/AppButton';
import InfoPill from '../components/InfoPill';
import SectionHeader from '../components/SectionHeader';
import { colors, radius, shadow, spacing } from '../constants/theme';
import { useDestinations } from '../context/DestinationsContext';

export default function DetailScreen({ route, navigation }) {
  const { destination } = route.params;
  const { deleteDestination, favoriteIds, toggleFavorite } = useDestinations();
  const [openingRoute, setOpeningRoute] = useState(false);
  const isFavorite = favoriteIds.includes(destination.id);

  async function openRouteInMaps() {
    setOpeningRoute(true);
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permissao negada', 'Permita acesso ao GPS para calcular a rota a partir da sua localizacao.');
        return;
      }

      const current = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });

      const origin = `${current.coords.latitude},${current.coords.longitude}`;
      const target = destination.coordinates
        ? `${destination.coordinates.latitude},${destination.coordinates.longitude}`
        : encodeURIComponent(`${destination.name}, ${destination.city}`);

      const routeUrl = `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${target}&travelmode=driving`;
      await Linking.openURL(routeUrl);
    } catch (error) {
      Alert.alert('Rota indisponivel', 'Nao foi possivel abrir a rota no Google Maps agora.');
    } finally {
      setOpeningRoute(false);
    }
  }

  function confirmDelete() {
    Alert.alert(
      'Excluir rota',
      'Deseja remover esta rota cadastrada?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Excluir',
          style: 'destructive',
          onPress: () => {
            deleteDestination(destination.id);
            navigation.goBack();
          },
        },
      ]
    );
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Image source={{ uri: destination.image }} style={styles.image} />

      <View style={styles.body}>
        <View style={styles.titleRow}>
          <View style={styles.titleBlock}>
            <Text style={styles.category}>{destination.category}</Text>
            <Text style={styles.title}>{destination.name}</Text>
            <View style={styles.location}>
              <Ionicons name="location-outline" size={18} color={colors.muted} />
              <Text style={styles.city}>{destination.city}</Text>
            </View>
          </View>
          <View style={styles.rating}>
            <Ionicons name="star" size={18} color={colors.amber} />
            <Text style={styles.ratingText}>{destination.rating.toFixed(1)}</Text>
          </View>
        </View>

        <View style={styles.quickActions}>
          <AppButton
            title={isFavorite ? 'Remover dos favoritos' : 'Favoritar destino'}
            icon={isFavorite ? 'heart' : 'heart-outline'}
            variant="ghost"
            onPress={() => toggleFavorite(destination.id)}
          />
        </View>

        <View style={styles.pills}>
          <InfoPill icon="time-outline" label="Duracao" value={destination.duration} />
          <InfoPill icon="ticket-outline" label="Entrada" value={destination.price} />
        </View>

        <SectionHeader title="Sobre o destino" />
        <Text style={styles.description}>{destination.description}</Text>

        <SectionHeader title="Dicas rapidas" />
        <View style={styles.tipList}>
          {destination.tips.map((tip) => (
            <View key={tip} style={styles.tip}>
              <Ionicons name="checkmark-circle" size={20} color={colors.success} />
              <Text style={styles.tipText}>{tip}</Text>
            </View>
          ))}
        </View>

        <View style={styles.actions}>
          <AppButton title="Voltar" icon="arrow-back" variant="ghost" onPress={() => navigation.goBack()} />
          <AppButton
            title={openingRoute ? 'Abrindo rota...' : 'Tracar rota no Maps'}
            icon="navigate-circle-outline"
            onPress={openRouteInMaps}
          />
          {destination.isCustom ? (
            <>
              <AppButton
                title="Editar rota"
                icon="create-outline"
                variant="ghost"
                onPress={() => navigation.navigate('AddDestination', { destination })}
              />
              <AppButton
                title="Excluir rota"
                icon="trash-outline"
                variant="ghost"
                onPress={confirmDelete}
              />
            </>
          ) : null}
          <AppButton
            title="Ver minha localizacao"
            icon="navigate-outline"
            variant="ghost"
            onPress={() => navigation.getParent()?.navigate('Location')}
          />
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    paddingBottom: spacing.xl,
  },
  image: {
    width: '100%',
    height: 280,
    backgroundColor: colors.surfaceMuted,
  },
  body: {
    marginTop: -24,
    marginHorizontal: spacing.md,
    padding: spacing.lg,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadow,
  },
  titleRow: {
    flexDirection: 'row',
    gap: spacing.md,
    justifyContent: 'space-between',
  },
  titleBlock: {
    flex: 1,
  },
  category: {
    color: colors.accent,
    fontSize: 12,
    fontWeight: '900',
    textTransform: 'uppercase',
  },
  title: {
    color: colors.ink,
    fontSize: 28,
    fontWeight: '900',
    marginTop: 4,
  },
  location: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: spacing.xs,
  },
  city: {
    color: colors.muted,
    flex: 1,
  },
  rating: {
    height: 44,
    minWidth: 62,
    paddingHorizontal: spacing.sm,
    borderRadius: radius.sm,
    backgroundColor: colors.surfaceMuted,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  ratingText: {
    color: colors.ink,
    fontWeight: '900',
  },
  quickActions: {
    marginTop: spacing.md,
  },
  pills: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginVertical: spacing.lg,
  },
  description: {
    color: colors.muted,
    fontSize: 16,
    lineHeight: 24,
    marginBottom: spacing.lg,
  },
  tipList: {
    gap: spacing.sm,
  },
  tip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    padding: spacing.md,
    borderRadius: radius.sm,
    backgroundColor: colors.background,
  },
  tipText: {
    flex: 1,
    color: colors.ink,
    fontWeight: '700',
  },
  actions: {
    gap: spacing.sm,
    marginTop: spacing.lg,
  },
});
