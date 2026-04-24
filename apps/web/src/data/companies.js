export const REGION_LABELS = {
  yeongdeungpo: '영등포구',
  gangseo: '강서구',
  yangcheon: '양천구'
};

const buildCompanies = (region, count, seed) =>
  Array.from({ length: count }).map((_, i) => {
    const n = i + 1;
    return {
      id: `${seed.code}-${String(n).padStart(3, '0')}`,
      name: `${REGION_LABELS[region]} ${seed.prefix} ${n}`,
      region,
      lat: Number((seed.lat + i * 0.0018).toFixed(6)),
      lng: Number((seed.lng + (i % 5) * 0.0021).toFixed(6)),
      logo: `https://picsum.photos/seed/${seed.code}${n}/120/120`,
      industry: ['IT 서비스', '제조', '바이오', '물류', '디자인'][i % 5],
      employees: 35 + i * 7,
      certifications: [['이노비즈'], ['메인비즈'], ['ISO 9001'], ['벤처기업']][i % 4],
      awards: [['서울시 우수기업상'], ['고용창출 우수기업'], ['산업혁신 대상'], ['수출유망기업']][i % 4],
      benefits: ['유연근무제', '건강검진 지원', '자기계발비', '식대 지원'],
      workEnvironment: ['수평적 소통', '직무 중심 성장', '멘토링 문화', '쾌적한 사무환경'],
      images: [
        `https://picsum.photos/seed/${seed.code}${n}a/640/360`,
        `https://picsum.photos/seed/${seed.code}${n}b/640/360`
      ],
      website: `https://example.com/${seed.code}/${n}`
    };
  });

export const companies = [
  ...buildCompanies('yeongdeungpo', 10, { lat: 37.5266, lng: 126.8961, prefix: '브릿지기업', code: 'yeo' }),
  ...buildCompanies('gangseo', 10, { lat: 37.5512, lng: 126.8495, prefix: '성장기업', code: 'gan' }),
  ...buildCompanies('yangcheon', 30, { lat: 37.5161, lng: 126.8664, prefix: '혁신기업', code: 'yan' })
];

export const regionOptions = [
  { value: 'all', label: '전체 지역' },
  { value: 'yeongdeungpo', label: '영등포구' },
  { value: 'gangseo', label: '강서구' },
  { value: 'yangcheon', label: '양천구' }
];
