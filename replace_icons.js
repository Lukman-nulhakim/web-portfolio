const fs = require('fs');
let content = fs.readFileSync('data/index.ts', 'utf8');

const mapping = {
  "Flutter": "SiFlutter",
  "Dart": "SiDart",
  "React": "SiReact",
  "JavaScript": "SiJavascript",
  "TypeScript": "SiTypescript",
  "Python": "SiPython",
  "Golang": "SiGo",
  "PHP": "SiPhp",
  "Java Mobile": "FaJava",
  "Laravel": "SiLaravel",
  "CodeIgniter": "SiCodeigniter",
  "Bootstrap": "SiBootstrap",
  "Tailwind": "SiTailwindcss",
  "jQuery": "SiJquery",
  "AJAX": "FaNetworkWired",
  "MySQL": "SiMysql",
  "PostgreSQL": "SiPostgresql",
  "MongoDB": "SiMongodb",
  "Firebase": "SiFirebase",
  "Git": "SiGit",
  "RestApi": "FaLink",
  "Postman": "SiPostman",
  "Figma": "SiFigma",
  "Android Studio": "SiAndroidstudio",
  "NetBeans": "SiApache"
};

for (const [name, icon] of Object.entries(mapping)) {
  const regex = new RegExp(`name:\\s*"${name}",\\s*icon:\\s*".*?"`, 'g');
  content = content.replace(regex, `name: "${name}",\n    icon: React.createElement(${icon})`);
}

fs.writeFileSync('data/index.ts', content);
console.log('done replacing');
