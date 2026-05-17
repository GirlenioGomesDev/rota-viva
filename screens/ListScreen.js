import { useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import DestinationCard from '../components/DestinationCard';
import { colors, radius, spacing } from '../constants/theme';
import { useDestinations } from '../context/DestinationsContext';

export default function ListScreen({ navigation }) {
  const { destinations, favoriteIds, toggleFavorite } = useDestinations();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('all');

  const filteredDestinations = useMemo(() => {
    const search = query.trim().toLowerCase();
    let data = destinations;

    if (filter === 'favorites') {
      data = data.filter((item) => favoriteIds.includes(item.id));
    }

    if (filter === 'mine') {
      data = data.filter((item) => item.isCustom);
    }

    if (!search) return data;

    return data.filter((item) =>
      `${item.name} ${item.city} ${item.category}`.toLowerCase().includes(search)
    );
  }, [destinations, favoriteIds, filter, query]);

  const filters = [
    { key: 'all', label: 'Todos' },
    { key: 'favorites', label: 'Favoritos' },
    { key: 'mine', label: 'Minhas rotas' },
  ];

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <Text style={styles.title}>Explore destinos</Text>
        <Text style={styles.subtitle}>FlatList com {destinations.length} itens, cards e navegacao para detalhes.</Text>
        <View style={styles.addButton}>
          <Text style={styles.addText} onPress={() => navigation.navigate('AddDestination')}>
            + Adicionar nova rota
          </Text>
        </View>

        <View style={styles.filters}>
          {filters.map((item) => (
            <Pressable
              key={item.key}
              onPress={() => setFilter(item.key)}
              style={[styles.filterButton, filter === item.key && styles.filterButtonActive]}
            >
              <Text style={[styles.filterText, filter === item.key && styles.filterTextActive]}>
                {item.label}
              </Text>
            </Pressable>
          ))}
        </View>

        <View style={styles.searchBox}>
          <Ionicons name="search-outline" size={20} color={colors.muted} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Buscar por cidade, nome ou categoria"
            placeholderTextColor={colors.muted}
            style={styles.input}
          />
        </View>
      </View>

      <FlatList
        data={filteredDestinations}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <DestinationCard
            item={item}
            isFavorite={favoriteIds.includes(item.id)}
            onFavoritePress={() => toggleFavorite(item.id)}
            onPress={() => navigation.navigate('Detail', { destination: item })}
          />
        )}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        initialNumToRender={6}
        maxToRenderPerBatch={6}
        windowSize={7}
        ListEmptyComponent={<Text style={styles.empty}>Nenhum destino encontrado.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  addButton: {
    alignSelf: 'flex-start',
    marginTop: spacing.md,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: radius.sm,
    backgroundColor: colors.surfaceMuted,
  },
  addText: {
    color: colors.primaryDark,
    fontWeight: '900',
  },
  filters: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.md,
  },
  filterButton: {
    flex: 1,
    minHeight: 40,
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.border,
  },
  filterButtonActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  filterText: {
    color: colors.muted,
    fontWeight: '900',
    fontSize: 12,
  },
  filterTextActive: {
    color: '#FFFFFF',
  },
  header: {
    padding: spacing.md,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  title: {
    color: colors.ink,
    fontSize: 26,
    fontWeight: '900',
  },
  subtitle: {
    color: colors.muted,
    lineHeight: 20,
    marginTop: 4,
  },
  searchBox: {
    marginTop: spacing.md,
    minHeight: 48,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.background,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    gap: spacing.sm,
  },
  input: {
    flex: 1,
    color: colors.ink,
    fontSize: 15,
  },
  listContent: {
    padding: spacing.md,
    paddingBottom: spacing.xl,
  },
  empty: {
    color: colors.muted,
    textAlign: 'center',
    marginTop: spacing.xl,
    fontWeight: '700',
  },
});
