import { useEffect, useMemo, useState } from 'react';
import { ImageBackground, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Accelerometer } from 'expo-sensors';
import { Ionicons } from '@expo/vector-icons';

import AppButton from '../components/AppButton';
import InfoPill from '../components/InfoPill';
import SectionHeader from '../components/SectionHeader';
import { colors, radius, shadow, spacing } from '../constants/theme';
import { useDestinations } from '../context/DestinationsContext';

export default function HomeScreen({ navigation }) {
  const { destinations } = useDestinations();
  const [shakeCount, setShakeCount] = useState(0);
  const [lastShake, setLastShake] = useState(0);

  const featured = destinations[0];
  const topRated = useMemo(() => destinations.filter((item) => item.rating >= 4.9).length, []);

  useEffect(() => {
    Accelerometer.setUpdateInterval(450);
    const subscription = Accelerometer.addListener(({ x, y, z }) => {
      const force = Math.sqrt(x * x + y * y + z * z);
      const now = Date.now();

      if (force > 1.85 && now - lastShake > 1200) {
        setShakeCount((current) => current + 1);
        setLastShake(now);
      }
    });

    return () => subscription.remove();
  }, [lastShake]);

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <ImageBackground source={{ uri: featured.image }} style={styles.hero} imageStyle={styles.heroImage}>
        <View style={styles.heroOverlay}>
          <Text style={styles.kicker}>Guia de viagem inteligente</Text>
          <Text style={styles.title}>Rota Viva</Text>
          <Text style={styles.subtitle}>
            Descubra destinos brasileiros, salve registros da viagem e use sensores reais do celular.
          </Text>
          <View style={styles.actions}>
            <AppButton
              title="Ver destinos"
              icon="map-outline"
              onPress={() => navigation.navigate('PlacesTab')}
              style={styles.actionButton}
            />
            <AppButton
              title="Usar GPS"
              icon="navigate-outline"
              variant="ghost"
              onPress={() => navigation.navigate('Location')}
              style={styles.actionButton}
            />
          </View>
        </View>
      </ImageBackground>

      <View style={styles.stats}>
        <InfoPill icon="earth-outline" label="Destinos" value={`${destinations.length} locais`} />
        <InfoPill icon="star-outline" label="Destaques" value={`${topRated} top`} />
      </View>

      <View style={styles.sensorCard}>
        <View style={styles.sensorIcon}>
          <Ionicons name="phone-portrait-outline" size={28} color={colors.primary} />
        </View>
        <View style={styles.sensorText}>
          <Text style={styles.sensorTitle}>Sensor de movimento ativo</Text>
          <Text style={styles.sensorDescription}>
            Balance o celular para simular uma descoberta surpresa. O acelerometro ja detectou {shakeCount} movimento(s).
          </Text>
        </View>
      </View>

      <SectionHeader
        title="Destino em destaque"
        subtitle="Exemplo de passagem de parametros: tocar abre a tela de detalhes com os dados do destino."
      />

      <View style={styles.featuredCard}>
        <Text style={styles.featuredCategory}>{featured.category}</Text>
        <Text style={styles.featuredTitle}>{featured.name}</Text>
        <Text style={styles.featuredDescription}>{featured.shortDescription}</Text>
        <AppButton
          title="Abrir detalhes"
          icon="chevron-forward"
          onPress={() => navigation.navigate('PlacesTab', {
            screen: 'Detail',
            params: { destination: featured },
          })}
        />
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
  hero: {
    minHeight: 330,
    justifyContent: 'flex-end',
  },
  heroImage: {
    opacity: 0.95,
  },
  heroOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
    padding: spacing.lg,
    backgroundColor: 'rgba(12, 35, 32, 0.46)',
  },
  kicker: {
    color: '#B9F4EA',
    fontSize: 13,
    fontWeight: '900',
    textTransform: 'uppercase',
    marginBottom: spacing.xs,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 42,
    fontWeight: '900',
  },
  subtitle: {
    color: '#ECFFFB',
    fontSize: 16,
    lineHeight: 24,
    marginTop: spacing.sm,
    maxWidth: 560,
  },
  actions: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.lg,
    flexWrap: 'wrap',
  },
  actionButton: {
    flexGrow: 1,
  },
  stats: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
    marginTop: spacing.md,
  },
  sensorCard: {
    margin: spacing.md,
    padding: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    flexDirection: 'row',
    gap: spacing.md,
    ...shadow,
  },
  sensorIcon: {
    width: 52,
    height: 52,
    borderRadius: radius.sm,
    backgroundColor: colors.surfaceMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sensorText: {
    flex: 1,
  },
  sensorTitle: {
    color: colors.ink,
    fontSize: 17,
    fontWeight: '900',
  },
  sensorDescription: {
    color: colors.muted,
    lineHeight: 20,
    marginTop: 4,
  },
  featuredCard: {
    marginHorizontal: spacing.md,
    padding: spacing.lg,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    gap: spacing.sm,
    ...shadow,
  },
  featuredCategory: {
    color: colors.accent,
    fontWeight: '900',
    textTransform: 'uppercase',
    fontSize: 12,
  },
  featuredTitle: {
    color: colors.ink,
    fontSize: 24,
    fontWeight: '900',
  },
  featuredDescription: {
    color: colors.muted,
    lineHeight: 21,
    marginBottom: spacing.sm,
  },
});
