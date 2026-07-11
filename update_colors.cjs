const fs = require('fs');
const path = require('path');

const colorMap = {
  '#F7F3ED': 'var(--dermalicious-white)',
  '#EFE8DE': 'var(--dermalicious-white)',
  '#1E2928': 'var(--dermalicious-black)',
  '#6C7773': 'var(--dermalicious-taupe)',
  '#315F5B': 'var(--dermalicious-taupe)',
  '#8EAAA3': 'var(--dermalicious-beige)',
  '#C6A66B': 'var(--dermalicious-taupe)',
  '#E5D4B2': 'var(--dermalicious-beige)',
  '#FFFDF8': 'var(--dermalicious-white)',
  '#FFFFFF': 'var(--dermalicious-white)',
  '#07110F': 'var(--dermalicious-black)'
};

function processDirectory(dir) {
  const files = fs.readdirSync(dir);
  
  for (const file of files) {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    
    if (stat.isDirectory()) {
      processDirectory(fullPath);
    } else if (fullPath.endsWith('.jsx') || fullPath.endsWith('.js') || fullPath.endsWith('.css')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      
      if (fullPath.endsWith('.css')) {
        // Special handling for styles.css root variables
        if (fullPath.includes('styles.css')) {
          content = content.replace(/:root {[\s\S]*?}/, `:root {
  --dermalicious-black: #000000;
  --dermalicious-beige: #C2B69B;
  --dermalicious-taupe: #AF9E81;
  --dermalicious-white: #FFFFFF;

  --primary-bg: var(--dermalicious-white);
  --secondary-bg: var(--dermalicious-white);
  --dark-text: var(--dermalicious-black);
  --muted-text: var(--dermalicious-taupe);
  --deep-muted-teal: var(--dermalicious-taupe);
  --soft-teal: var(--dermalicious-beige);
  --warm-gold: var(--dermalicious-taupe);
  --light-gold: var(--dermalicious-beige);
  --warm-ivory: var(--dermalicious-white);
  --white: var(--dermalicious-white);
  --dark-cinematic-bg: var(--dermalicious-black);
}`);
        }
      }
      
      // Replace inline colors
      for (const [hex, cssVar] of Object.entries(colorMap)) {
        // Replace in JS strings like '#F7F3ED'
        const regex1 = new RegExp(`'${hex}'`, 'gi');
        content = content.replace(regex1, `'${cssVar}'`);
        
        const regex2 = new RegExp(`"${hex}"`, 'gi');
        content = content.replace(regex2, `"${cssVar}"`);
        
        // Handle rgba combinations that used hex equivalents conceptually,
        // or just leave rgba as is (since rgba is not matched by hex).
        // For rgba(198,166,107,...) -> taupe rgba(175,158,129,...)
        content = content.replace(/rgba\(198,\s*166,\s*107/g, 'rgba(175, 158, 129'); // warm-gold -> taupe
        content = content.replace(/rgba\(7,\s*17,\s*15/g, 'rgba(0, 0, 0'); // dark -> black
        content = content.replace(/rgba\(255,\s*253,\s*248/g, 'rgba(255, 255, 255'); // ivory -> white
        content = content.replace(/rgba\(49,\s*95,\s*91/g, 'rgba(175, 158, 129'); // teal -> taupe
      }
      
      fs.writeFileSync(fullPath, content, 'utf8');
    }
  }
}

processDirectory(path.join(__dirname, 'src'));
console.log('Colors updated successfully.');
