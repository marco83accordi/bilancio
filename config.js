/*
  CONFIGURAZIONE DELL'APP — è l'unico file da modificare.

  1) Al posto del blocco "firebase" incolla quello che ti dà la console di Firebase
     (Impostazioni progetto > Le tue app > Configurazione SDK).
  2) In "famiglia" scrivi le email vere con cui ognuno entrerà.
     Le stesse email vanno scritte anche nel file firestore.rules.

  3) "tema" sceglie i colori di ognuno: "scuro", "pastello" oppure "auto" (come il telefono).
     Ognuno può cambiarli anche dall'app, toccando il suo nome in alto.

  Finché apiKey contiene "INCOLLA", l'app funziona in modalità prova (dati finti).
*/
window.APP_CONFIG = {
  firebase: {
   apiKey: "AIzaSyDAuyxJoMp1Agb954Jw-Q_AX6-yEMoe49k",
  authDomain: "bilancio-famigliare-1a14c.firebaseapp.com",
  projectId: "bilancio-famigliare-1a14c",
  storageBucket: "bilancio-famigliare-1a14c.firebasestorage.app",
  messagingSenderId: "32086694862",
  appId: "1:32086694862:web:901fb388c8b1ebb23da99f"
  },
  famiglia: [
    { email: "marco.accordi@gmail.com",     nome: "Marco",     ruolo: "genitore", tema: "scuro" },
    { email: "valentina.maestrelli@libero.it", nome: "Valentina", ruolo: "genitore", tema: "pastello" },
    { email: "tommasoaccordi.2014@gmail.com",   nome: "Tommaso",   ruolo: "figlio", tema: "scuro" }
  ],
  // Conti in banca (li vedete solo voi due). "titolare" sceglie il conto proposto
  // di solito a ognuno; il conto con risparmio: true riceve il risparmio del mese.
  conti: [
    { id: "ing",       nome: "ING di Marco",     titolare: "Marco" },
    { id: "bcc",       nome: "BCC di Valentina", titolare: "Valentina" },
    { id: "risparmio", nome: "Risparmio ING",    risparmio: true }
  ]
};
