import { useEffect, useState } from 'react';
import { Alert, Image, ScrollView, StyleSheet, Switch, Text, TextInput, View } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as ImagePicker from 'expo-image-picker';
import { Ionicons } from '@expo/vector-icons';

import AppButton from '../components/AppButton';
import SectionHeader from '../components/SectionHeader';
import { colors, radius, shadow, spacing } from '../constants/theme';

const PROFILE_KEY = '@rota-viva:profile';

export default function ProfileScreen() {
  const [photo, setPhoto] = useState(null);
  const [name, setName] = useState('Viajante');
  const [email, setEmail] = useState('');
  const [favoriteTrip, setFavoriteTrip] = useState('Natureza e aventura');
  const [editing, setEditing] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [offlineGuide, setOfflineGuide] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    async function loadProfile() {
      try {
        const storedProfile = await AsyncStorage.getItem(PROFILE_KEY);
        if (!storedProfile) return;

        const profile = JSON.parse(storedProfile);
        setPhoto(profile.photo || null);
        setName(profile.name || 'Viajante');
        setEmail(profile.email || '');
        setFavoriteTrip(profile.favoriteTrip || 'Natureza e aventura');
        setNotifications(profile.notifications ?? true);
        setOfflineGuide(profile.offlineGuide ?? false);
      } catch (error) {
        console.warn('Nao foi possivel carregar o perfil.', error);
      } finally {
        setLoaded(true);
      }
    }

    loadProfile();
  }, []);

  useEffect(() => {
    if (!loaded) return;

    const profile = {
      photo,
      name,
      email,
      favoriteTrip,
      notifications,
      offlineGuide,
    };

    AsyncStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
  }, [email, favoriteTrip, loaded, name, notifications, offlineGuide, photo]);

  async function pickFromGallery() {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permissao negada', 'Permita acesso a galeria para escolher uma imagem.');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled) {
      setPhoto(result.assets[0].uri);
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
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled) {
      setPhoto(result.assets[0].uri);
    }
  }

  function saveProfile() {
    Alert.alert('Perfil atualizado', 'Suas informacoes foram salvas nesta sessao do app.');
    setEditing(false);
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <SectionHeader
        title="Perfil do viajante"
        subtitle="Use camera ou galeria para personalizar o perfil e ajuste preferencias do app."
      />

      <View style={styles.profileCard}>
        <View style={styles.avatar}>
          {photo ? (
            <Image source={{ uri: photo }} style={styles.avatarImage} />
          ) : (
            <Ionicons name="person-outline" size={54} color={colors.primary} />
          )}
        </View>

        <Text style={styles.name}>{name || 'Viajante'}</Text>
        <Text style={styles.meta}>{email || 'Email nao informado'}</Text>
        <Text style={styles.preference}>{favoriteTrip || 'Preferencia de viagem nao informada'}</Text>

        <View style={styles.photoActions}>
          <AppButton title="Camera" icon="camera-outline" onPress={takePhoto} style={styles.photoButton} />
          <AppButton title="Galeria" icon="images-outline" variant="ghost" onPress={pickFromGallery} style={styles.photoButton} />
        </View>
      </View>

      <View style={styles.editCard}>
        <AppButton
          title={editing ? 'Ocultar edicao' : 'Editar meus dados'}
          icon={editing ? 'chevron-up-outline' : 'create-outline'}
          variant="ghost"
          onPress={() => setEditing((current) => !current)}
        />

        {editing ? (
          <View style={styles.hiddenForm}>
            <Text style={styles.inputLabel}>Nome</Text>
            <TextInput
              value={name}
              onChangeText={setName}
              placeholder="Digite seu nome"
              placeholderTextColor={colors.muted}
              style={styles.input}
            />

            <Text style={styles.inputLabel}>Email</Text>
            <TextInput
              value={email}
              onChangeText={setEmail}
              placeholder="Digite seu email"
              placeholderTextColor={colors.muted}
              keyboardType="email-address"
              autoCapitalize="none"
              style={styles.input}
            />

            <Text style={styles.inputLabel}>Tipo de viagem preferida</Text>
            <TextInput
              value={favoriteTrip}
              onChangeText={setFavoriteTrip}
              placeholder="Ex: praia, trilha, historia, gastronomia"
              placeholderTextColor={colors.muted}
              style={styles.input}
            />

            <AppButton title="Salvar perfil" icon="save-outline" onPress={saveProfile} style={styles.saveButton} />
          </View>
        ) : null}
      </View>

      <View style={styles.settingsCard}>
        <Text style={styles.settingsTitle}>Configuracoes</Text>

        <View style={styles.settingRow}>
          <View style={styles.settingText}>
            <Text style={styles.settingLabel}>Alertas de viagem</Text>
            <Text style={styles.settingDescription}>Receber lembretes e novidades dos destinos.</Text>
          </View>
          <Switch
            value={notifications}
            onValueChange={setNotifications}
            trackColor={{ false: colors.border, true: colors.surfaceMuted }}
            thumbColor={notifications ? colors.primary : '#FFFFFF'}
          />
        </View>

        <View style={styles.settingRow}>
          <View style={styles.settingText}>
            <Text style={styles.settingLabel}>Guia offline</Text>
            <Text style={styles.settingDescription}>Simula salvar informacoes para consulta sem internet.</Text>
          </View>
          <Switch
            value={offlineGuide}
            onValueChange={setOfflineGuide}
            trackColor={{ false: colors.border, true: colors.surfaceMuted }}
            thumbColor={offlineGuide ? colors.primary : '#FFFFFF'}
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
    padding: spacing.md,
    paddingBottom: spacing.xl,
  },
  profileCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    padding: spacing.lg,
    ...shadow,
  },
  avatar: {
    width: 122,
    height: 122,
    borderRadius: 61,
    backgroundColor: colors.surfaceMuted,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  avatarImage: {
    width: '100%',
    height: '100%',
  },
  name: {
    color: colors.ink,
    fontSize: 24,
    fontWeight: '900',
    marginTop: spacing.md,
  },
  meta: {
    color: colors.muted,
    textAlign: 'center',
    marginTop: 4,
  },
  preference: {
    color: colors.primaryDark,
    fontWeight: '800',
    marginTop: spacing.xs,
    textAlign: 'center',
  },
  photoActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginTop: spacing.lg,
  },
  photoButton: {
    minWidth: 130,
    flexGrow: 1,
  },
  settingsCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
    marginTop: spacing.md,
    ...shadow,
  },
  editCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    marginTop: spacing.md,
    ...shadow,
  },
  hiddenForm: {
    marginTop: spacing.sm,
  },
  settingsTitle: {
    color: colors.ink,
    fontSize: 20,
    fontWeight: '900',
    marginBottom: spacing.sm,
  },
  inputLabel: {
    color: colors.ink,
    fontWeight: '900',
    marginTop: spacing.md,
    marginBottom: spacing.xs,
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
  saveButton: {
    marginTop: spacing.md,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
    paddingVertical: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  settingText: {
    flex: 1,
  },
  settingLabel: {
    color: colors.ink,
    fontWeight: '900',
    fontSize: 16,
  },
  settingDescription: {
    color: colors.muted,
    lineHeight: 19,
    marginTop: 3,
  },
});
