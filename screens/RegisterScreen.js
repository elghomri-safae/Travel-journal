import React from 'react';
import { useForm, Controller } from 'react-hook-form';
import {
  View, Text, TextInput, TouchableOpacity,
  SafeAreaView, KeyboardAvoidingView, Platform,
  ImageBackground, Alert, ScrollView,
} from 'react-native';
import { addUser, getUserByEmail } from '../services/database';
import { authStyles } from '../styles/appStyles';

const BACKGROUND_IMAGE = require('../assets/background.jpg');

// Regex utilisée pour vérifier le format email
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function RegisterScreen({ navigation }) {

  // Initialisation du formulaire avec React Hook Form
  const {
    control,
    handleSubmit,
    getValues,
    formState: { errors },
  } = useForm({
    defaultValues: { nom: '', email: '', motDePasse: '', confirmer: '' },
  });

  // Vérification puis création du nouvel utilisateur dans SQLite
  const onSubmit = (data) => {
    const emailNormalise = data.email.trim().toLowerCase();

    getUserByEmail(emailNormalise)
      .then(existant => {

        // Vérifie si l'email existe déjà
        if (existant) {
          Alert.alert('Erreur', 'Un compte existe déjà avec cet email.');
          return;
        }

        // Ajoute le nouvel utilisateur dans la base SQLite
        return addUser(data.nom.trim(), emailNormalise, data.motDePasse)
          .then(() => {

            // Redirection vers Login après création du compte
            Alert.alert('Succès', 'Compte créé ! Vous pouvez vous connecter.', [
              { text: 'OK', onPress: () => navigation.navigate('Login') },
            ]);
          });
      })
      .catch(err => console.error('Erreur inscription :', err));
      //       // capte toute erreur de getUserByEmail ou addUser
  };

  return (

    // Ajuste l'écran lorsque le clavier apparaît
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>


      {/* Image de fond du screen */}
      <ImageBackground source={BACKGROUND_IMAGE} style={authStyles.imageFond} resizeMode="cover">

        {/* Overlay pour améliorer la lisibilité */}
        <View style={authStyles.overlay}>
          <SafeAreaView style={{ flex: 1 }}>
            <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: 'center' }}>
             

              {/* En-tête du screen */}
              <View style={authStyles.entete}>
                <Text style={authStyles.icone}>🌍</Text>
                <Text style={authStyles.etiquette}>JOURNAL DE VOYAGE</Text>
                <Text style={authStyles.titre}>Créer un compte</Text>
                <Text style={authStyles.sousTitre}>Commencez votre carnet de souvenirs</Text>
              </View>

              {/* Carte contenant le formulaire */}
              <View style={authStyles.carte}>

                {/* Champ nom avec validation */}
                <Text style={authStyles.label}>Nom</Text>
                <Controller
                  control={control}
                  name="nom"
                  rules={{ required: 'Le nom est obligatoire.' }}

                  render={({ field: { onChange, value } }) => (

                    <TextInput
                      style={[authStyles.champ, errors.nom && authStyles.champErreur]}
                      placeholder="Votre prénom ou pseudo"
                      placeholderTextColor="#8D8DAA"
                      value={value}
                      onChangeText={onChange}
                    />
                  )}
                />

                {/* Affichage erreur nom */}
                {errors.nom && <Text style={authStyles.erreur}>{errors.nom.message}</Text>}

                {/* Champ email avec validation */}
                <Text style={authStyles.label}>Email</Text>
                <Controller
                // // Controller : connecte TextInput à useForm

                  control={control}   
                  name="email"
                  rules={{
                    required: "L'email est obligatoire.",
                    pattern: { value: EMAIL_REGEX, message: 'Format email invalide.' },
                  }}
                  render={({ field: { onChange, value } }) => (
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
                      secureTextEntry
                    />
                  )}
                />

                {/* Affichage erreur mot de passe */}
                {errors.motDePasse && <Text style={authStyles.erreur}>{errors.motDePasse.message}</Text>}

                {/* Champ confirmation mot de passe */}
                <Text style={authStyles.label}>Confirmer le mot de passe</Text>
                <Controller
                  control={control}
                  name="confirmer"
                  rules={{
                    required: 'Veuillez confirmer le mot de passe.',
                    validate: v => v === getValues('motDePasse') || 'Les mots de passe ne correspondent pas.',
                    
                  }}
                  render={({ field: { onChange, value } }) => (
                    <TextInput
                      style={[authStyles.champ, errors.confirmer && authStyles.champErreur]}
                      placeholder="••••••••"
                      placeholderTextColor="#8D8DAA"
                      value={value}
                      onChangeText={onChange}
                      secureTextEntry
                    />
                  )}
                />

                {/* Affichage erreur confirmation */}
                {errors.confirmer && <Text style={authStyles.erreur}>{errors.confirmer.message}</Text>}

                {/* Bouton création compte */}
                <TouchableOpacity style={authStyles.boutonPrimaire} onPress={handleSubmit(onSubmit)}>
                  <Text style={authStyles.boutonPrimaireTexte}>🚀  Créer mon compte</Text>
                </TouchableOpacity>

                {/* Navigation vers Login */}
                <TouchableOpacity style={authStyles.lien} onPress={() => navigation.navigate('Login')}>
                  <Text style={authStyles.lienTexte}>
                    Déjà un compte ?{' '}
                    <Text style={authStyles.lienAccent}>Se connecter</Text>
                  </Text>
                </TouchableOpacity>

              </View>
            </ScrollView>
          </SafeAreaView>
        </View>
      </ImageBackground>
    </KeyboardAvoidingView>
  );
}

