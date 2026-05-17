import { useState } from 'react';
import { Alert, Image, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import * as Location from 'expo-location';
import { Ionicons } from '@expo/vector-icons';

import AppButton from '../components/AppButton';
import SectionHeader from '../components/SectionHeader';
import { colors, radius, shadow, spacing } from '../constants/theme';
import { useDestinations } from '../context/DestinationsContext';

const fallbackImage = 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80';

export default function AddDestinationScreen({ navigation, route }) {
  const editingDestination = route.params?.destination;
  const { addDestination, updateDestination } = useDestinations();
  const [name, setName] = useState(editingDestination?.name || '');
  const [city, setCity] = useState(editingDestination?.city || '');
  const [category, setCategory] = useState(editingDestination?.category || '');
  const [price, setPrice] = useState(editingDestination?.price || '');
  const [duration, setDuration] = useState(editingDestination?.duration || '');
  const [description, setDescription] = useState(editingDestination?.description || '');
  const [image, setImage] = useState(editingDestination?.image || null);
  const [coordinates, setCoordinates] = useState(editingDestination?.coordinates || null);
  const [saving, setSaving] = useState(false);
  const [locating, setLocating] = useState(false);
  const isEditing = Boolean(editingDestination);

  async function pickFromGallery() {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permissao negada', 'Permita acesso a galeria para escolher uma imagem.');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [16, 9],
      quality: 0.85,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  }

  async function takePhoto() {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permissao negada', 'Permita acesso a camera para registrar uma foto.');
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [16, 9],
      quality: 0.85,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  }

  async function useCurrentLocation() {
    setLocating(true);
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permissao negada', 'Permita acesso ao GPS para cadastrar a coordenada da rota.');
      setLocating(false);
      return;
    }

    try {
      const current = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });

      setCoordinates({
        latitude: current.coords.latitude,
        longitude: current.coords.longitude,
      });
    } catch (error) {
      Alert.alert('GPS indisponivel', 'Nao foi possivel obter sua localizacao agora.');
    } finally {
      setLocating(false);
    }
  }

  function handleSave() {
    if (!name.trim() || !city.trim() || !description.trim()) {
      Alert.alert('Campos obrigatorios', 'Preencha nome, cidade e descricao da rota.');
      return;
    }

    setSaving(true);
    const newDestination = {
      name: name.trim(),
      city: city.trim(),
      category: category.trim() || 'Rota',
      price: price.trim() || 'A combinar',
      duration: duration.trim() || 'Livre',
      image: image || fallbackImage,
      shortDescription: description.trim(),
      description: description.trim(),
      coordinates,
    };

    if (isEditing) {
      updateDestination(editingDestination.id, newDestination);
      Alert.alert('Rota atualizada', 'As alteracoes da rota foram salvas.');
    } else {
      addDestination(newDestination);
      Alert.alert('Rota cadastrada', 'A nova rota foi adicionada na lista de destinos.');
    }

    setSaving(false);
    navigation.goBack();
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <SectionHeader
        title={isEditing ? 'Editar rota' : 'Cadastrar rota'}
        subtitle="Adicione imagem, detalhes e coordenada para abrir rota no Google Maps."
      />

      <View style={styles.imageBox}>
        {image ? (
          <Image source={{ uri: image }} style={styles.preview} />
        ) : (
          <View style={styles.emptyImage}>
            <Ionicons name="image-outline" size={42} color={colors.primary} />
            <Text style={styles.emptyText}>Escolha uma imagem para a rota</Text>
          </View>
        )}
      </View>

      <View style={styles.row}>
        <AppButton title="Camera" icon="camera-outline" onPress={takePhoto} style={styles.rowButton} />
        <AppButton title="Galeria" icon="images-outline" variant="ghost" onPress={pickFromGallery} style={styles.rowButton} />
      </View>

      <View style={styles.form}>
        <Text style={styles.label}>Nome da rota</Text>
        <TextInput value={name} onChangeText={setName} placeholder="Ex: Mirante da cidade" placeholderTextColor={colors.muted} style={styles.input} />

        <Text style={styles.label}>Cidade/Estado</Text>
        <TextInput value={city} onChangeText={setCity} placeholder="Ex: Sao Paulo, SP" placeholderTextColor={colors.muted} style={styles.input} />

        <Text style={styles.label}>Categoria</Text>
        <TextInput value={category} onChangeText={setCategory} placeholder="Ex: Trilha, Praia, Parque" placeholderTextColor={colors.muted} style={styles.input} />

        <Text style={styles.label}>Preco</Text>
        <TextInput value={price} onChangeText={setPrice} placeholder="Ex: Gratis ou R$ 20" placeholderTextColor={colors.muted} style={styles.input} />

        <Text style={styles.label}>Duracao</Text>
        <TextInput value={duration} onChangeText={setDuration} placeholder="Ex: 2h" placeholderTextColor={colors.muted} style={styles.input} />

        <Text style={styles.label}>Descricao</Text>
        <TextInput
          value={description}
          onChangeText={setDescription}
          placeholder="Descreva a rota, o local e dicas importantes"
          placeholderTextColor={colors.muted}
          style={[styles.input, styles.textArea]}
          multiline
        />

        <View style={styles.locationBox}>
          <View style={styles.locationText}>
            <Text style={styles.locationTitle}>Coordenada da rota</Text>
            <Text style={styles.locationValue}>
              {coordinates
                ? `${coordinates.latitude.toFixed(6)}, ${coordinates.longitude.toFixed(6)}`
                : 'Use o GPS atual ou deixe o Maps buscar pelo nome.'}
            </Text>
          </View>
          <AppButton
            title={locating ? 'Buscando...' : 'Usar GPS'}
            icon="locate-outline"
            variant="ghost"
            onPress={useCurrentLocation}
          />
        </View>

        <AppButton
          title={saving ? 'Salvando...' : isEditing ? 'Salvar alteracoes' : 'Salvar nova rota'}
          icon="save-outline"
          onPress={handleSave}
          style={styles.saveButton}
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
    padding: spacing.md,
    paddingBottom: spacing.xl,
  },
  imageBox: {
    height: 190,
    borderRadius: radius.md,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    ...shadow,
  },
  preview: {
    width: '100%',
    height: '100%',
  },
  emptyImage: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    backgroundColor: colors.surfaceMuted,
  },
  emptyText: {
    color: colors.primaryDark,
    fontWeight: '800',
  },
  row: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.md,
  },
  rowButton: {
    flex: 1,
  },
  form: {
    marginTop: spacing.md,
    padding: spacing.lg,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadow,
  },
  label: {
    color: colors.ink,
    fontWeight: '900',
    marginBottom: spacing.xs,
    marginTop: spacing.md,
  },
  input: {
    minHeight: 48,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.background,
    color: colors.ink,
    fontSize: 15,
    paddingHorizontal: spacing.md,
  },
  textArea: {
    minHeight: 98,
    paddingTop: spacing.sm,
    textAlignVertical: 'top',
  },
  locationBox: {
    marginTop: spacing.md,
    padding: spacing.md,
    borderRadius: radius.sm,
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.border,
    gap: spacing.sm,
  },
  locationText: {
    gap: 4,
  },
  locationTitle: {
    color: colors.ink,
    fontWeight: '900',
  },
  locationValue: {
    color: colors.muted,
    lineHeight: 20,
  },
  saveButton: {
    marginTop: spacing.lg,
  },
});
