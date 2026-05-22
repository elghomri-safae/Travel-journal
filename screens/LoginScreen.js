import React from 'react';
import { useForm, Controller } from 'react-hook-form';
// useForm    → gère l'état du formulaire
// Controller → connecte TextInput à useForm
import {
  View, Text, TextInput, TouchableOpacity,
  SafeAreaView, KeyboardAvoidingView, Platform,
  ImageBackground, Alert,
} from 'react-native';
import { getUserByEmail } from '../services/database';
import { authStyles } from '../styles/appStyles';

const BACKGROUND_IMAGE = require('../assets/background.jpg');

// Regex utilisée pour vérifier le format de l'email
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function LoginScreen({ navigation }) {
// navigation est un objet passé automatiquement par React Navigation à chaque écran. 
// Il contient des fonctions pour changer d'écran.

  // Initialisation du formulaire avec React Hook Form
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: { email: '', motDePasse: '' },
  });




  

  // Vérification des informations de connexion dans SQLite
  const onSubmit = (data) => {
    getUserByEmail(data.email.trim().toLowerCase())
      .then(user => {

        // Vérifie si le compte existe
        if (!user) {
          Alert.alert('Erreur', 'Aucun compte trouvé avec cet email.');
          return;
        }

        // Vérifie si le mot de passe est correct
        if (user.mot_de_passe !== data.motDePasse) {
          Alert.alert('Erreur', 'Mot de passe incorrect.');
          return;
        }

        // Redirection vers Home avec les informations utilisateur
        navigation.replace('Home', { userId: user.id, nomUser: user.nom });

      })
      .catch(err => console.error('Erreur connexion :', err));
  };


  return (
    // Ajuste l'écran lorsque le clavier apparaît
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>

      {/* Image de fond de l'écran */}
      <ImageBackground source={BACKGROUND_IMAGE} style={authStyles.imageFond} resizeMode="cover">
        
        <View style={authStyles.overlay}>
          <SafeAreaView style={{ flex: 1, justifyContent: 'center' }}>
            {/* SafeAreaView est une boîte invisible qui 
            empêche le contenu de se cacher derrière 
            l'encoche ou la barre du bas du téléphone,
             et justifyContent: center centre tout son contenu verticalement */}

            {/* En-tête du screen */}
            <View style={authStyles.entete}>
              <Text style={authStyles.icone}>✈️</Text>
              <Text style={authStyles.etiquette}>JOURNAL DE VOYAGE</Text>
              <Text style={authStyles.titre}>Bon retour !</Text>
              <Text style={authStyles.sousTitre}>Connectez-vous pour retrouver vos souvenirs</Text>
            </View>

            {/* Carte contenant le formulaire */}
            <View style={authStyles.carte}>

              {/* Champ email avec validation */}
              <Text style={authStyles.label}>Email</Text>
              <Controller
                control={control}
                name="email"
                rules={{
                  required: "L'email est obligatoire.",
                  pattern: { value: EMAIL_REGEX, message: 'Format email invalide.' },
                }}
                render={  ({ field: { onChange, value } }) => (
                  <TextInput
                    style={[authStyles.champ, errors.email && authStyles.champErreur]}
                    placeholder="votre@email.com"
                    placeholderTextColor="#8D8DAA"
                    value={value}
                    onChangeText={onChange}
                    autoCapitalize="none"
                    keyboardType="email-address"
                  />
                )}
              />

              {/* Affichage erreur email */}
              {errors.email && <Text style={authStyles.erreur}>{errors.email.message}</Text>}

              {/* Champ mot de passe avec validation */}
              <Text style={authStyles.label}>Mot de passe</Text>
              <Controller
                control={control}
                name="motDePasse"
                rules={{
                  required: 'Le mot de passe est obligatoire.',
                  minLength: { value: 6, message: 'Minimum 6 caractères.' },
                  validate: {
                    majuscule: v => /[A-Z]/.test(v) || 'Au moins 1 majuscule requise.',
                    chiffre: v => /[0-9]/.test(v) || 'Au moins 1 chiffre requis.',
                  },
                }}
                render={({ field: { onChange, value } }) => (
                  <TextInput
                    style={[authStyles.champ, errors.motDePasse && authStyles.champErreur]}
                    placeholder="••••••••"
                    placeholderTextColor="#8D8DAA"
                    value={value}
                    onChangeText={onChange}
                    // onChange est une fonction fournie automatiquement par Controller dans l'objet field.
                    secureTextEntry
                  />
                )}
              />

              {/* Affichage erreur mot de passe */}
              {errors.motDePasse && <Text style={authStyles.erreur}>{errors.motDePasse.message}</Text>}

              {/* Bouton de connexion */}
              <TouchableOpacity style={authStyles.boutonPrimaire} onPress={handleSubmit(onSubmit)}>

                <Text style={authStyles.boutonPrimaireTexte}>🔑  Se connecter</Text>
              </TouchableOpacity>

              {/* Navigation vers Register */}
              <TouchableOpacity style={authStyles.lien} onPress={() => navigation.navigate('Register')}>
                <Text style={authStyles.lienTexte}>
                  Pas encore de compte ?{' '}
                  <Text style={authStyles.lienAccent}>Créer un compte</Text>
                </Text>
              </TouchableOpacity>

            </View>
          </SafeAreaView>
        </View>
      </ImageBackground>
    </KeyboardAvoidingView>
  );
}