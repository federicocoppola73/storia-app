import React from 'react';
import { Linking, Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import type { SupportedLocale } from '../../i18n/locales';

const COPY: Record<SupportedLocale, { title: string; body: string; button: string }> = {
  it: { title: 'Aggiornamento necessario', body: 'È disponibile una nuova versione di Chronicle Hound con domande, dati e funzioni nuove. Per continuare a giocare aggiorna l’app.', button: 'Aggiorna ora' },
  en: { title: 'Update required', body: 'A new version of Chronicle Hound is available with new questions, data and features. Please update the app to keep playing.', button: 'Update now' },
  es: { title: 'Actualización necesaria', body: 'Hay una nueva versión de Chronicle Hound con preguntas, datos y funciones nuevas. Actualiza la app para seguir jugando.', button: 'Actualizar ahora' },
  fr: { title: 'Mise à jour nécessaire', body: 'Une nouvelle version de Chronicle Hound est disponible, avec de nouvelles questions, données et fonctions. Mets l’app à jour pour continuer à jouer.', button: 'Mettre à jour' },
  de: { title: 'Update erforderlich', body: 'Es gibt eine neue Version von Chronicle Hound mit neuen Fragen, Daten und Funktionen. Bitte aktualisiere die App, um weiterzuspielen.', button: 'Jetzt aktualisieren' },
};

/** Finestra a tutto schermo che non si puo' chiudere: l'unica uscita e' lo store. */
export default function UpdateRequiredModal({ locale, storeUrl }: { locale: SupportedLocale; storeUrl: string }) {
  const copy = COPY[locale] ?? COPY.en;
  return (
    <Modal visible animationType="fade" statusBarTranslucent onRequestClose={() => undefined}>
      <View style={styles.screen}>
        <Text style={styles.title}>{copy.title}</Text>
        <Text style={styles.body}>{copy.body}</Text>
        <Pressable accessibilityRole="button" style={styles.button} onPress={() => { void Linking.openURL(storeUrl).catch(() => undefined); }}>
          <Text style={styles.buttonText}>{copy.button}</Text>
        </Pressable>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#27141A', alignItems: 'center', justifyContent: 'center', padding: 32 },
  title: { color: '#FFFFFF', fontSize: 26, fontWeight: '800', textAlign: 'center', marginBottom: 16 },
  body: { color: '#DFD0D5', fontSize: 16, lineHeight: 23, textAlign: 'center', marginBottom: 32 },
  button: { backgroundColor: '#739C65', borderRadius: 14, paddingVertical: 14, paddingHorizontal: 36 },
  buttonText: { color: '#27141A', fontSize: 17, fontWeight: '800' },
});
