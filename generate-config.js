// Vercel 빌드 시 실행됨. 환경변수(SUPABASE_URL, SUPABASE_ANON_KEY)로 config.js를 생성.
const fs = require('fs');

const url = process.env.SUPABASE_URL;
const anonKey = process.env.SUPABASE_ANON_KEY;

if (!url || !anonKey) {
  console.error('SUPABASE_URL / SUPABASE_ANON_KEY 환경변수가 설정되지 않았습니다.');
  process.exit(1);
}

const content = `window.SUPABASE_CONFIG = {
  url: '${url}',
  anonKey: '${anonKey}'
};
`;

fs.writeFileSync('config.js', content);
console.log('config.js 생성 완료');
