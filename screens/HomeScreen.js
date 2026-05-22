import React, { useState, useCallback } from 'react';
import {
  View, Text, FlatList, TouchableOpacity,
  SafeAreaView, Image, Alert,
  ImageBackground, TextInput,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { getVoyages, deleteVoyage } from '../services/database';
import { homeStyles } from '../styles/appStyles';

// Image de fond utilisée dans tout l'écran Home
const BACKGROUND_IMAGE = require('../assets/background.jpg');

export default function HomeScreen({ navigation, route }) {

  // Récupération du userId transmis après la connexion
  const userId = route.params?.userId;

  // États pour les voyages et la barre de recherche
  const [voyages, setVoyages] = useState([]);
  const [recherche, setRecherche] = useState('');

  // Recharge les voyages à chaque retour sur l'écran
  useFocusEffect(
    useCallback(() => {
      chargerVoyages();
    }, [])
  );

  const chargerVoyages = () => {
    getVoyages(userId)
      .then(data => setVoyages(data))
      .catch(err => console.error('Erreur chargement :', err));
  };

  // Confirmation avant suppression d'un voyage
  const confirmerSuppression = (id) => {
    Alert.alert(
      'Supprimer',
      'Veux-tu vraiment supprimer ce voyage ?',
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Supprimer',
          style: 'destructive',
          onPress: () => {
            deleteVoyage(id)
              .then(() => chargerVoyages())
              .catch(err => console.error('Erreur suppression :', err));
          },
        },
      ]
    );
  };

  // Déconnexion et retour vers l'écran Login
  const seDeconnecter = () => {
    Alert.alert(
      'Déconnexion',
      'Veux-tu vraiment te déconnecter ?',
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Déconnexion',
          style: 'destructive',
          onPress: () => navigation.replace('Login'),

        },
      ]
    );
  };

  // Filtrage des voyages selon le texte recherché
  const voyagesFiltres = voyages.filter(v =>
    v.lieu.toLowerCase().includes(recherche.toLowerCase()) ||
    v.description.toLowerCase().includes(recherche.toLowerCase())
  );

  const renderVoyage = ({ item }) => (
    <TouchableOpacity
      style={homeStyles.carte}

      // Navigation vers les détails du voyage sélectionné
      onPress={() => navigation.navigate('Detail', { item, userId })}
    >
      {/* Affichage de la première image du voyage */}
      {item.images && item.images.length > 0 && (
        <Image source={{ uri: item.images[0] }} style={homeStyles.carteImage} />
      )}

      {/* Informations principales du voyage */}
      <View style={homeStyles.carteContenu}>
        <Text style={homeStyles.lieu}>{item.lieu}</Text>
        <Text style={homeStyles.description} numberOfLines={2}>{item.description}</Text>
        <Text style={homeStyles.date}>{item.date}</Text>
      </View>

      {/* Bouton de suppression du voyage */}
      <TouchableOpacity
        style={homeStyles.boutonSupprimer}
        onPress={() => confirmerSuppression(item.id)}
      >
        <Text style={homeStyles.boutonSupprimerTexte}>🗑</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );

  return (
    <ImageBackground source={BACKGROUND_IMAGE} style={homeStyles.imageFond} resizeMode="cover">
      <View style={homeStyles.overlayFond}>
        <SafeAreaView style={{ flex: 1 }}>

          {/* En-tête principal de l'application */}
          <View style={homeStyles.entete}>
            <Text style={homeStyles.etiquette}>TRIPS</Text>
            <Text style={homeStyles.titre}>Mes souvenirs de{'\n'}voyage</Text>
            <Text style={homeStyles.sousTitre}>
              {voyages.length} escapade{voyages.length !== 1 ? 's' : ''} enregistrée{voyages.length !== 1 ? 's' : ''}
            </Text>
          </View>

          {/* Barre de recherche des voyages */}
          <View style={homeStyles.barreRecherche}>
            <Text style={homeStyles.iconeRecherche}>🔍</Text>

            <TextInput
              style={homeStyles.champRecherche}
              placeholder="Rechercher un lieu ou une ambiance"
              placeholderTextColor="#8D8DAA"
              value={recherche}
              onChangeText={setRecherche}
            />
          </View>

          {/* Nombre de résultats affichés */}
          <Text style={homeStyles.compteur}>
            {voyagesFiltres.length} RÉSULTAT{voyagesFiltres.length !== 1 ? 'S' : ''}
          </Text>

          <FlatList
            data={voyagesFiltres}

            keyExtractor={(item) => item.id.toString()}

            renderItem={renderVoyage}

            contentContainerStyle={homeStyles.liste}

            // Message affiché si aucun voyage n'existe
            ListEmptyComponent={
              <View style={homeStyles.emptyContainer}>
                <Text style={homeStyles.emptyIcone}>✈️</Text>
                <Text style={homeStyles.emptyTitre}>Aucun souvenir pour le moment</Text>
                <Text style={homeStyles.emptySousTitre}>
                  Commencez votre carnet avec une première destination et une belle photo.
                </Text>
              </View>
            }
          />

          {/* Bouton flottant pour se déconnecter */}
          <TouchableOpacity
            style={homeStyles.boutonLogout}
            onPress={seDeconnecter}
          >
            <Text style={homeStyles.boutonLogoutTexte}>⏻</Text>
          </TouchableOpacity>

          {/* Bouton flottant pour ajouter un voyage */}
          <TouchableOpacity
            style={homeStyles.boutonAjouter}

            // Navigation vers le formulaire d'ajout
            onPress={() => navigation.navigate('Formulaire', { userId })}
          >
            <Text style={homeStyles.boutonAjouterTexte}>+</Text>
          </TouchableOpacity>

        </SafeAreaView>
      </View>
    </ImageBackground>
  );
}

