// Dil telefonun dilidir: Türkçeyse Türkçe, başka her dilde İngilizce. Bütün sayfalar ve oyun bunu okur.
document.documentElement.lang = /^tr(-|$)/i.test(navigator.language || '') ? 'tr' : 'en';
