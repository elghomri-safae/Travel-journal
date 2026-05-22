import { StyleSheet, Platform } from 'react-native';

// ─────────────────────────────────────────────
//  PALETTE DE COULEURS
// ─────────────────────────────────────────────
export const colors = {
  background: '#F5EFE6',
  primary: '#2D6A4F',
  primaryLight: '#52B788',
  primaryPale: '#D8F3DC',
  textDark: '#1A1A2E',
  textMedium: '#4A4A6A',
  textLight: '#8D8DAA',
  surface: 'rgba(255, 255, 255, 0.85)',
  surfaceGlass: 'rgba(255, 255, 255, 0.65)',
  overlayDark: 'rgba(0, 0, 0, 0.18)',
  overlayLight: 'rgba(245, 239, 230, 0.55)',
  danger: '#EF4444',
  dangerLight: '#FEE2E2',
  border: 'rgba(45, 106, 79, 0.15)',
  borderInput: '#E5E7EB',
};

// ─────────────────────────────────────────────
//  STYLES COMMUNS
// ─────────────────────────────────────────────
export const common = StyleSheet.create({
  conteneur: { flex: 1, backgroundColor: colors.background },
  carte: {
    backgroundColor: colors.surface,
    borderRadius: 20,
    marginBottom: 16,
    overflow: 'hidden',
    shadowColor: '#2D6A4F',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 5,
    borderWidth: 1,
    borderColor: colors.border,
  },
  boutonPrimaire: {
    backgroundColor: colors.primary,
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
    marginBottom: 12,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  boutonPrimaireTexte: { color: '#FFFFFF', fontSize: 15, fontWeight: '700', letterSpacing: 0.5 },
  boutonOutline: {
    borderWidth: 2, borderColor: colors.primary,
    paddingVertical: 14, borderRadius: 16, alignItems: 'center', marginBottom: 12,
  },
  boutonOutlineTexte: { color: colors.primary, fontSize: 15, fontWeight: '700', letterSpacing: 0.5 },
  boutonDanger: {
    backgroundColor: colors.dangerLight,
    paddingVertical: 14, borderRadius: 16, alignItems: 'center', marginBottom: 12,
  },
  boutonDangerTexte: { color: colors.danger, fontSize: 15, fontWeight: '700' },
  labelSection: {
    fontSize: 11, fontWeight: '700', color: colors.primary,
    letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 6, marginTop: 4,
  },
  erreur: { fontSize: 12, color: colors.danger, marginTop: 4, marginLeft: 4 },
});

// ─────────────────────────────────────────────
//  STYLES AUTH (Login & Register)
// ─────────────────────────────────────────────
export const authStyles = StyleSheet.create({
  imageFond: { flex: 1 },
  overlay: { flex: 1, backgroundColor: 'rgba(0, 30, 15, 0.45)' },
  entete: {
    alignItems: 'center',
    marginHorizontal: 24,
    marginBottom: 28,
    marginTop: Platform.OS === 'ios' ? 20 : 10,
  },
  icone: { fontSize: 48, marginBottom: 12 },
  etiquette: {
    fontSize: 11, fontWeight: '700', color: 'rgba(255,255,255,0.75)',
    letterSpacing: 3, textTransform: 'uppercase', marginBottom: 8,
  },
  titre: {
    fontSize: 34, fontWeight: '900', color: '#FFFFFF',
    fontStyle: 'italic', textAlign: 'center', marginBottom: 8,
    textShadowColor: 'rgba(0,0,0,0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 6,
  },
  sousTitre: {
    fontSize: 14, color: 'rgba(255,255,255,0.8)',
    textAlign: 'center', lineHeight: 20, fontStyle: 'italic',
  },
  carte: {
    marginHorizontal: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.75)',
    borderRadius: 24,
    padding: 24,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.9)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 10,
  },
  label: {
    fontSize: 11, fontWeight: '700', color: colors.primary,
    letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 8, marginTop: 14,
  },
  champ: {
    backgroundColor: 'rgba(255,255,255,0.92)',
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 15,
    color: colors.textDark,
    borderWidth: 1,
    borderColor: colors.borderInput,
  },
  // ← Ajout : bordure rouge sur champ en erreur
  champErreur: {
    borderColor: colors.danger,
  },
  erreur: {
    fontSize: 12,
    color: colors.danger,
    marginTop: 4,
    marginLeft: 4,
  },
  boutonPrimaire: {
    backgroundColor: colors.primary,
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
    marginTop: 24,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 10,
    elevation: 7,
  },
  boutonPrimaireTexte: { color: '#FFFFFF', fontSize: 16, fontWeight: '700', letterSpacing: 0.6 },
  lien: { marginTop: 16, alignItems: 'center', paddingVertical: 8 },
  lienTexte: { fontSize: 14, color: colors.textMedium },
  lienAccent: { color: colors.primary, fontWeight: '700' },
});

// ─────────────────────────────────────────────
//  STYLES HOME SCREEN
// ─────────────────────────────────────────────
export const homeStyles = StyleSheet.create({
  conteneur: { flex: 1 },
  imageFond: { flex: 1 },
  overlayFond: { flex: 1, backgroundColor: colors.overlayLight },
  entete: {
    marginHorizontal: 20,
    marginTop: Platform.OS === 'ios' ? 60 : 40,
    marginBottom: 16,
    backgroundColor: colors.surfaceGlass,
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.8)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
boutonLogout: {
  position: 'absolute',
  bottom: 34,
  left: 24,
  backgroundColor: colors.danger,
  width: 56,
  height: 56,
  borderRadius: 28,
  alignItems: 'center',
  justifyContent: 'center',
  shadowColor: colors.danger,
  shadowOffset: { width: 0, height: 6 },
  shadowOpacity: 0.4,
  shadowRadius: 12,
  elevation: 8,
},
boutonLogoutTexte: {
  color: '#FFFFFF',
  fontSize: 22,
  fontWeight: '700',
},
  etiquette: {
    fontSize: 11, fontWeight: '700', color: colors.primary,
    letterSpacing: 2, textTransform: 'uppercase', marginBottom: 4,
  },
  titre: {
    fontSize: 32, fontWeight: '900', color: colors.textDark,
    lineHeight: 38, fontStyle: 'italic', marginBottom: 6,
  },
  sousTitre: { fontSize: 13, color: colors.textMedium },
  barreRecherche: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: colors.surface,
    marginHorizontal: 20, marginBottom: 12,
    borderRadius: 16, paddingHorizontal: 14, paddingVertical: 12,
    borderWidth: 1, borderColor: colors.border,
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06, shadowRadius: 4, elevation: 2,
  },
  iconeRecherche: { fontSize: 15, marginRight: 8, color: colors.textLight },
  champRecherche: { flex: 1, fontSize: 14, color: colors.textDark, padding: 0 },
  compteur: {
    fontSize: 11, fontWeight: '700', color: colors.textMedium,
    letterSpacing: 1.2, textTransform: 'uppercase', marginHorizontal: 24, marginBottom: 8,
  },
  liste: { paddingHorizontal: 20, paddingBottom: 120 },
  carte: {
    backgroundColor: colors.surface,
    borderRadius: 20, marginBottom: 14, overflow: 'hidden',
    shadowColor: '#2D6A4F', shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1, shadowRadius: 12, elevation: 4,
    borderWidth: 1, borderColor: colors.border,
  },
  carteImage: { width: '100%', height: 130 },
  carteContenu: { padding: 14, flex: 1 },
  lieu: { fontSize: 17, fontWeight: '800', color: colors.textDark, marginBottom: 4 },
  description: { fontSize: 13, color: colors.textMedium, marginBottom: 6, lineHeight: 18 },
  date: { fontSize: 11, color: colors.textLight, fontStyle: 'italic' },
  emptyContainer: { alignItems: 'center', marginTop: 60, paddingHorizontal: 30 },
  emptyIcone: { fontSize: 48, marginBottom: 16, opacity: 0.5 },
  emptyTitre: {
    fontSize: 20, fontWeight: '800', color: colors.textDark,
    fontStyle: 'italic', marginBottom: 8, textAlign: 'center',
  },
  emptySousTitre: { fontSize: 14, color: colors.textMedium, textAlign: 'center', lineHeight: 20 },
  boutonSupprimer: {
    position: 'absolute', top: 10, right: 10,
    backgroundColor: colors.dangerLight, padding: 8, borderRadius: 10,
  },
  boutonSupprimerTexte: { fontSize: 14 },
  boutonAjouter: {
    position: 'absolute', bottom: 34, right: 24,
    backgroundColor: colors.primary,
    width: 56, height: 56, borderRadius: 28,
    alignItems: 'center', justifyContent: 'center',
    shadowColor: colors.primary, shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4, shadowRadius: 12, elevation: 8,
  },
  boutonAjouterTexte: { color: '#FFFFFF', fontSize: 28, fontWeight: '300', marginTop: -2 },
});

// ─────────────────────────────────────────────
//  STYLES DETAIL SCREEN
// ─────────────────────────────────────────────
export const detailStyles = StyleSheet.create({
  conteneur: { flex: 1, backgroundColor: colors.background },
  imagePrincipale: { width: '100%', height: 280 },
  badgeDate: {
    position: 'absolute', top: 240, right: 20,
    backgroundColor: colors.primary, paddingHorizontal: 14, paddingVertical: 6, borderRadius: 20,
  },
  badgeDateTexte: { color: '#fff', fontSize: 12, fontWeight: '700', letterSpacing: 0.5 },
  contenu: { padding: 22 },
  lieu: { fontSize: 28, fontWeight: '900', color: colors.textDark, fontStyle: 'italic', marginBottom: 4 },
  date: { fontSize: 13, color: colors.textLight, marginBottom: 18, fontStyle: 'italic' },
  separateur: { height: 1, backgroundColor: colors.border, marginBottom: 18 },
  labelSection: {
    fontSize: 11, fontWeight: '700', color: colors.primary,
    letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 8,
  },
  description: { fontSize: 15, color: colors.textMedium, lineHeight: 24 },
  galerie: { paddingHorizontal: 22, marginTop: 8 },
  labelSection2: {
    fontSize: 11, fontWeight: '700', color: colors.primary,
    letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 12,
  },
  photo: { width: '100%', height: 210, borderRadius: 16, marginBottom: 12 },
  boutonModifier: {
    backgroundColor: colors.primary, paddingVertical: 16, borderRadius: 16,
    alignItems: 'center', marginBottom: 12,
    shadowColor: colors.primary, shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3, shadowRadius: 8, elevation: 6,
  },
  boutonModifierTexte: { color: '#FFFFFF', fontSize: 15, fontWeight: '700', letterSpacing: 0.5 },
  boutonSupprimer: {
    backgroundColor: colors.dangerLight, paddingVertical: 14,
    borderRadius: 16, alignItems: 'center', marginBottom: 12,
  },
  boutonSupprimerTexte: { color: colors.danger, fontSize: 15, fontWeight: '700' },
  boutonRetour: {
    borderWidth: 2, borderColor: colors.primary,
    paddingVertical: 14, borderRadius: 16, alignItems: 'center',
  },
  boutonRetourTexte: { color: colors.primary, fontSize: 15, fontWeight: '700', letterSpacing: 0.5 },
});

// ─────────────────────────────────────────────
//  STYLES FORMULAIRE SCREEN
// ─────────────────────────────────────────────
export const formulaireStyles = StyleSheet.create({
  conteneur: { flex: 1 },
  imageFond: { flex: 1 },
  overlayFond: { flex: 1, backgroundColor: colors.overlayLight },
  scroll: { paddingBottom: 50 },
  entete: {
    marginHorizontal: 20,
    marginTop: Platform.OS === 'ios' ? 60 : 40,
    marginBottom: 24,
    backgroundColor: colors.surfaceGlass,
    borderRadius: 20, padding: 20,
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.8)',
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08, shadowRadius: 8, elevation: 3,
  },
  etiquette: {
    fontSize: 11, fontWeight: '700', color: colors.primary,
    letterSpacing: 2, textTransform: 'uppercase', marginBottom: 4,
  },
  titre: {
    fontSize: 28, fontWeight: '900', color: colors.textDark,
    fontStyle: 'italic', lineHeight: 34, marginBottom: 8,
  },
  sousTitre: { fontSize: 14, color: colors.textMedium, lineHeight: 20, fontStyle: 'italic' },
  formulaire: {
    marginHorizontal: 20, backgroundColor: colors.surfaceGlass,
    borderRadius: 20, padding: 20,
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.8)',
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06, shadowRadius: 8, elevation: 3,
  },
  label: {
    fontSize: 11, fontWeight: '700', color: colors.primary,
    letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 8, marginTop: 16,
  },
  champ: {
    backgroundColor: 'rgba(255,255,255,0.9)', borderRadius: 14,
    paddingHorizontal: 16, paddingVertical: 14,
    fontSize: 15, color: colors.textDark,
    borderWidth: 1, borderColor: colors.borderInput,
  },
  champErreur: { borderColor: colors.danger },
  champMultiligne: { height: 130, paddingTop: 14 },
  champDate: {
    backgroundColor: 'rgba(255,255,255,0.9)', borderRadius: 14,
    paddingHorizontal: 16, paddingVertical: 14,
    borderWidth: 1, borderColor: colors.borderInput,
  },
  champDateTexte: { fontSize: 15, color: colors.textDark },
  erreur: { fontSize: 12, color: colors.danger, marginTop: 4, marginLeft: 4 },
  boutonEnregistrer: {
    backgroundColor: colors.primary, paddingVertical: 16, borderRadius: 16,
    alignItems: 'center', marginTop: 28,
    shadowColor: colors.primary, shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35, shadowRadius: 10, elevation: 7,
  },
  boutonTexte: { color: '#FFFFFF', fontSize: 16, fontWeight: '700', letterSpacing: 0.6 },
  boutonImage: {
    backgroundColor: 'rgba(45,106,79,0.1)', padding: 18, borderRadius: 14,
    alignItems: 'center', marginTop: 8,
    borderWidth: 1.5, borderColor: colors.primaryLight, borderStyle: 'dashed',
  },
  boutonImageTexte: { fontSize: 14, color: colors.primary, fontWeight: '600', marginTop: 4 },
  boutonImageSousTitre: { fontSize: 12, color: colors.textLight, marginTop: 2 },
  boutonImageErreur: { borderColor: colors.danger },
  miniImage: {
    width: 80, height: 80, borderRadius: 12,
    marginRight: 10, marginTop: 10,
    borderWidth: 2, borderColor: 'rgba(255,255,255,0.8)',
  },
});