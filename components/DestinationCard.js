import { Image, Pressable, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { colors, radius, shadow, spacing } from '../constants/theme';

export default function DestinationCard({ item, isFavorite, onFavoritePress, onPress }) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.card, pressed && styles.pressed]}>
      <Image source={{ uri: item.image }} style={styles.image} />
      <View style={styles.content}>
        <View style={styles.topLine}>
          <View style={styles.categoryRow}>
            <Text style={styles.category}>{item.category}</Text>
            {item.isCustom ? <Text style={styles.customBadge}>Minha rota</Text> : null}
          </View>
          <View style={styles.rating}>
            <Ionicons name="star" size={14} color={colors.amber} />
            <Text style={styles.ratingText}>{item.rating.toFixed(1)}</Text>
          </View>
        </View>

        <View style={styles.titleRow}>
          <Text style={styles.title} numberOfLines={1}>{item.name}</Text>
          <TouchableOpacity
            onPress={onFavoritePress}
            style={styles.favoriteButton}
            activeOpacity={0.7}
          >
            <Ionicons
              name={isFavorite ? 'heart' : 'heart-outline'}
              size={22}
              color={isFavorite ? colors.accent : colors.muted}
            />
          </TouchableOpacity>
        </View>
        <View style={styles.location}>
          <Ionicons name="location-outline" size={16} color={colors.muted} />
          <Text style={styles.city} numberOfLines={1}>{item.city}</Text>
        </View>
        <Text style={styles.description} numberOfLines={2}>{item.shortDescription}</Text>

        <View style={styles.footer}>
          <Text style={styles.price}>{item.price}</Text>
          <Text style={styles.distance}>{item.distance}</Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    marginBottom: spacing.md,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border,
    ...shadow,
  },
  pressed: {
    opacity: 0.9,
    transform: [{ scale: 0.99 }],
  },
  image: {
    width: '100%',
    height: 150,
    backgroundColor: colors.surfaceMuted,
  },
  content: {
    padding: spacing.md,
    gap: spacing.xs,
  },
  topLine: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  category: {
    color: colors.primary,
    fontWeight: '800',
    fontSize: 12,
    textTransform: 'uppercase',
  },
  categoryRow: {
    flex: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: spacing.xs,
  },
  customBadge: {
    color: colors.primaryDark,
    backgroundColor: colors.surfaceMuted,
    borderRadius: radius.sm,
    paddingHorizontal: spacing.xs,
    paddingVertical: 2,
    fontSize: 11,
    fontWeight: '900',
  },
  rating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  ratingText: {
    color: colors.ink,
    fontWeight: '800',
  },
  title: {
    color: colors.ink,
    fontSize: 20,
    fontWeight: '900',
    flex: 1,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  favoriteButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
  },
  location: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  city: {
    color: colors.muted,
    fontSize: 14,
    flex: 1,
  },
  description: {
    color: colors.muted,
    lineHeight: 20,
    marginTop: 4,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: spacing.sm,
  },
  price: {
    color: colors.accent,
    fontWeight: '900',
    fontSize: 15,
  },
  distance: {
    color: colors.primaryDark,
    fontWeight: '800',
  },
});
