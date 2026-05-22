import React, { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import * as ImagePicker from 'expo-image-picker';
import DateTimePicker from '@react-native-community/datetimepicker';
import {
  View, Text, TextInput, TouchableOpacity,
  SafeAreaView, ScrollView, KeyboardAvoidingView, Platform, Image,
  ImageBackground,
} from 'react-native';
import { addVoyage, updateVoyage } from '../services/database';
import { formulaireStyles } from '../styles/appStyles';

// Image de fond utilisée dans l'écran formulaire
const BACKGROUND_IMAGE = require('../assets/background.jpg');

export default function FormulaireScreen({ navigation, route }) {

  // Vérifie si on est en mode ajout ou modification
  const voyageExistant = route.params?.item || null;



  // route.params = { userId: 1, item: { id: 3, lieu: 'Paris', ... } }
  const modeEdition = voyageExistant !== null;



  const userId = route.params?.userId;


  // États pour la date, le DatePicker et les images
  const [date, setDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);


  // Initialisation des images selon le mode édition
  const [images, setImages] = useState(
    modeEdition ? voyageExistant.images : []
  );


  // Gestion de l'erreur liée aux images
const [erreurImages, setErreurImages] = useState('');




  // Initialisation du formulaire avec React Hook Form
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      lieu: modeEdition ? voyageExistant.lieu : '',
      description: modeEdition ? voyageExistant.description : '',
    },
  });

  // Mise à jour de la date choisie
  const onChangeDate = (event, selectedDate) => {


    const currentDate = selectedDate || date;
    setShowDatePicker(false);
    setDate(currentDate);
  };



  // Ouverture de la galerie pour sélectionner des images
  const choisirImages = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({

      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsMultipleSelection: true,

    });

    // Sauvegarde des images sélectionnées
    if (!result.canceled) {
      setImages(result.assets.map(a => a.uri));
      setErreurImages('');
    }
  };

  // Validation et enregistrement du formulaire
  const onSubmit = (data) => {
    if (images.length === 0) {
      setErreurImages('Veuillez choisir au moins une photo.');
      return;
    }

    // Formatage de la date avant sauvegarde
    const dateStr = date.toLocaleDateString('fr-FR');

    // Mise à jour d'un voyage existant
    if (modeEdition) {

      updateVoyage(voyageExistant.id, data.lieu, data.description, dateStr, images)

        .then(() => navigation.pop(2))
     
        .catch(err => console.error('Erreur modification :', err));

    } else {

      // Ajout d'un nouveau voyage lié à l'utilisateur connecté
      addVoyage(userId, data.lieu, data.description, dateStr, images)

        // Retour à l'écran précédent après ajout
        .then(() => navigation.goBack())
        .catch(err => console.error('Erreur ajout :', err));
    }
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>

      {/* Image de fond du formulaire */}
      <ImageBackground
        source={BACKGROUND_IMAGE}
        style={formulaireStyles.imageFond}
        resizeMode="cover"
      >
        <View style={formulaireStyles.overlayFond}>
          <SafeAreaView style={{ flex: 1 }}>

            {/* Scroll vertical du formulaire */}
            <ScrollView contentContainerStyle={formulaireStyles.scroll}>

              {/* En-tête du formulaire */}
              <View style={formulaireStyles.entete}>
                <Text style={formulaireStyles.etiquette}>
                  {modeEdition ? 'MODIFIER' : 'NOUVEAU SOUVENIR'}
                </Text>

                <Text style={formulaireStyles.titre}>
                  {modeEdition ? 'Modifier le voyage' : 'Ajouter un souvenir de voyage'}
                </Text>

                <Text style={formulaireStyles.sousTitre}>
                  Ajoutez une photo et une description marquante pour enrichir votre carnet.
                </Text>
              </View>

              {/* Conteneur principal du formulaire */}
              <View style={formulaireStyles.formulaire}>

                {/* Champ lieu */}
                <Text style={formulaireStyles.label}>Lieu</Text>

                <Controller
                  control={control}
                  name="lieu"
                  rules={{ required: 'Le lieu est obligatoire.' }}

                  // Liaison entre React Hook Form et TextInput
                  render={({ field: { onChange, value } }) => (
                    <TextInput
                      style={[formulaireStyles.champ, errors.lieu && formulaireStyles.champErreur]}
                      placeholder="Kyoto, Lisbonne, Marrakech..."
                      placeholderTextColor="#8D8DAA"
                      value={value}
                      onChangeText={onChange}
                    />
                  )}
                />

                {/* Affichage de l'erreur du champ lieu */}
                {errors.lieu && <Text style={formulaireStyles.erreur}>{errors.lieu.message}</Text>}

                {/* Champ description */}
                <Text style={formulaireStyles.label}>Description</Text>

                <Controller
                  control={control}
                  name="description"
                  rules={{ required: 'La description est obligatoire.' }}

                  // Liaison du champ description avec le formulaire
                  render={({ field: { onChange, value } }) => (
                    <TextInput
                      style={[
                        formulaireStyles.champ,
                        formulaireStyles.champMultiligne,
                        errors.description && formulaireStyles.champErreur
                      ]}
                      placeholder="Ambiance, rencontre, moment fort, saveurs..."
                      placeholderTextColor="#8D8DAA"
                      value={value}
                      onChangeText={onChange}
                      multiline={true}
                      // multiline → champ sur plusieurs lignes
                      numberOfLines={5}
                      // hauteur initiale = 5 lignes
                      textAlignVertical="top"
                      // texte commence en haut (Android)

                    />
                  )}
                />

                {/* Affichage de l'erreur du champ description */}
                {errors.description && <Text style={formulaireStyles.erreur}>{errors.description.message}</Text>}

                {/* Champ date */}
                <Text style={formulaireStyles.label}>Date — AAAA-MM-JJ</Text>

                {/* Bouton pour ouvrir le calendrier */}
                <TouchableOpacity
                  style={formulaireStyles.champDate}
                  onPress={() => setShowDatePicker(true)}
                >
                  <Text style={formulaireStyles.champDateTexte}>
                    {date.toISOString().split('T')[0]}
                  </Text>
                </TouchableOpacity>

                {/* Affichage du sélecteur de date */}
                {showDatePicker && (
                  <DateTimePicker

                    value={date}
                    mode="date"
                    display="default"
                    onChange={onChangeDate}
                  />
                )}?????

                {/* Sélection des images */}
                <Text style={formulaireStyles.label}>Photo</Text>

                <TouchableOpacity
                  style={[
                    formulaireStyles.boutonImage,
                    erreurImages ? formulaireStyles.boutonImageErreur : null
                  ]}
                  onPress={choisirImages}
                >
                  <Text style={{ fontSize: 28 }}>📷</Text>

                  <Text style={formulaireStyles.boutonImageTexte}>
                    Ajouter une photo
                  </Text>

                  <Text style={formulaireStyles.boutonImageSousTitre}>
                    Appareil photo ou galerie
                  </Text>
                </TouchableOpacity>

                {/* Affichage de l'erreur liée aux images */}
                {erreurImages ? (
                  <Text style={formulaireStyles.erreur}>{erreurImages}</Text>
                ) : null}

                {/* Prévisualisation des images sélectionnées */}
                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                  {images.map((uri, i) => (
                    <Image
                      key={i}
                      source={{ uri }}
                     
                      style={formulaireStyles.miniImage}
                    />
                  ))}
                </ScrollView>

                {/* Bouton d'enregistrement du formulaire */}
                <TouchableOpacity
                  style={formulaireStyles.boutonEnregistrer}
                  onPress={handleSubmit(onSubmit)}
                >
                  <Text style={formulaireStyles.boutonTexte}>
                    {modeEdition ? '  Modifier' : '  Enregistrer'}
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

