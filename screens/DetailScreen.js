import React from 'react';
import {
  View, Text, Image, ScrollView,
  TouchableOpacity, SafeAreaView, Alert,
} from 'react-native';
import { deleteVoyage } from '../services/database';
import { detailStyles } from '../styles/appStyles';

export default function DetailScreen({ navigation, route }) {

  // Récupération du voyage sélectionné
  const item = route.params.item;

  // Récupération du userId pour le transmettre au formulaire
  const userId = route.params?.userId;

  // Confirmation avant suppression du voyage
  const confirmerSuppression = () => {
    Alert.alert(
      'Supprimer',
      'Veux-tu vraiment supprimer ce voyage ?',
      [
        { text: 'Annuler', style: 'cancel' },

        {
          text: 'Supprimer',
          style: 'destructive',

          // Suppression du voyage puis retour à l'écran précédent
          onPress: () => {
            deleteVoyage(item.id)

              // Retour automatique après suppression
              .then(() => navigation.goBack())
              .catch(err => console.error('Erreur suppression :', err));
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={detailStyles.conteneur}>
      <ScrollView>

        {/* Affichage de la première image du voyage */}
        {item.images && item.images.length > 0 && (
          <View>

            <Image
              source={{ uri: item.images[0] }}
              style={detailStyles.imagePrincipale}
              resizeMode="cover"
            />

            {/* Badge contenant la date du voyage */}
            <View style={detailStyles.badgeDate}>
              <Text style={detailStyles.badgeDateTexte}>{item.date}</Text>
            </View>

          </View>
        )}

        {/* Section des informations du voyage */}
        <View style={detailStyles.contenu}>

          {/* Affichage du lieu du voyage */}
          <Text style={detailStyles.lieu}>{item.lieu}</Text>

          {/* Affichage de la date si aucune image n'existe */}
          {(!item.images || item.images.length === 0) && (
            <Text style={detailStyles.date}>{item.date}</Text>
          )}

          {/* Ligne de séparation visuelle */}
          <View style={detailStyles.separateur} />

          {/* Titre de la section description */}
          <Text style={detailStyles.labelSection}>Description</Text>

          {/* Description complète du voyage */}
          <Text style={detailStyles.description}>{item.description}</Text>

        </View>

        {/* Galerie complète des photos du voyage */}
        {item.images && item.images.length > 0 && (

          <View style={detailStyles.galerie}>

            <Text style={detailStyles.labelSection2}>
              Photos du voyage
            </Text>

            {/* Affichage de toutes les images enregistrées */}
            {item.images.map((uri, i) => (

              <Image
                key={i}
                source={{ uri }}
                style={detailStyles.photo}
                resizeMode="cover"

              />
            ))}

          </View>
        )}

        {/* Section des boutons d'action */}
        <View style={detailStyles.contenu}>

          {/* Navigation vers le formulaire de modification */}
          <TouchableOpacity
            style={detailStyles.boutonModifier}
            onPress={() => navigation.navigate('Formulaire', { item, userId })}
          >
            <Text style={detailStyles.boutonModifierTexte}>
               Modifier
            </Text>
          </TouchableOpacity>

          {/* Bouton de suppression du voyage */}
          <TouchableOpacity
            style={detailStyles.boutonSupprimer}
            onPress={confirmerSuppression}
          >
            <Text style={detailStyles.boutonSupprimerTexte}>
               Supprimer
            </Text>
          </TouchableOpacity>

          {/* Retour à l'écran précédent */}
          <TouchableOpacity
            style={detailStyles.boutonRetour}
            onPress={() => navigation.goBack()}
          >
            <Text style={detailStyles.boutonRetourTexte}>
              Retour
            </Text>
          </TouchableOpacity>

        </View>

      </ScrollView>
    </SafeAreaView>
  );
}