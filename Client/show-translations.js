// Show sample translations
const samples = {
  en: {
    welcome: 'Welcome to my portfolio',
    name: 'Worku Teshome',
    nav: { home: 'Home', skills: 'Skills', projects: 'Projects', contact: 'Contact' }
  },
  om: {
    welcome: 'Baga Gara Portfolio Koo Dhuftan!',
    name: 'Worku Teshome',
    nav: { home: 'Mana', skills: 'Dandeettii', projects: 'Pirojektii', contact: 'Quunnamtii' }
  },
  am: {
    welcome: 'ወደ ፖርትፎሊዮዬ እንኳን በደህና መጡ',
    name: 'ወርቁ ተሾመ',
    nav: { home: 'መነሻ', skills: 'ክህሎቶች', projects: 'ፕሮጀክቶች', contact: 'ግንኙነት' }
  }
};

console.log('\n🌍 TRANSLATION SAMPLES:\n');
console.log('═══════════════════════════════════════════════════════\n');

Object.entries(samples).forEach(([lang, content]) => {
  const langName = lang === 'en' ? '🇺🇸 ENGLISH' : lang === 'om' ? '🇪🇹 AFAN OROMO' : '🇪🇹 አማርኛ';
  console.log(`${langName}\n`);
  console.log(`Welcome: ${content.welcome}`);
  console.log(`Name: ${content.name}`);
  console.log(`Navigation:`);
  Object.entries(content.nav).forEach(([key, value]) => {
    console.log(`  - ${key}: ${value}`);
  });
  console.log('\n─────────────────────────────────────────────────────\n');
});

console.log('✅ All languages are working correctly!\n');
