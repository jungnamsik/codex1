# 기업성장브릿지 맵 (Monorepo)

영등포구/강서구/양천구의 우수 기업을 지도 기반으로 탐색하는 인터랙티브 포털입니다.

## 1) 로컬 실행

```bash
npm install
cp apps/web/.env.example apps/web/.env
# .env에 VITE_GOOGLE_MAPS_API_KEY 입력
npm run dev
```

## 2) 모노레포 구조

- `apps/web`: Vite 기반 웹앱
- `packages`: 공용 패키지 확장용 디렉터리

## 3) 기업 데이터 수정

`apps/web/src/data/companies.js`에서 `companies` 데이터만 수정하면 즉시 반영됩니다.

- 지역별 구성: 영등포구 10개 / 강서구 10개 / 양천구 30개
- 총계: 50개

## 4) 빌드

```bash
npm run build
```

산출물 경로: `apps/web/dist/public`

## 5) GitHub Pages 배포 방법

이 저장소에는 GitHub Pages 자동 배포 워크플로우가 포함되어 있습니다.

### (A) GitHub 저장소 설정
1. GitHub 저장소 → **Settings → Pages** 이동
2. **Build and deployment / Source** 를 **GitHub Actions**로 선택

### (B) 시크릿 설정
Google Maps API 키를 GitHub Actions에서 사용하도록 다음 시크릿을 추가하세요.

1. 저장소 → **Settings → Secrets and variables → Actions**
2. **New repository secret**
3. 이름: `VITE_GOOGLE_MAPS_API_KEY`
4. 값: 발급받은 Google Maps JavaScript API 키

### (C) 배포 실행
- `main` 브랜치로 push 하면 `.github/workflows/deploy-pages.yml`가 자동 실행됩니다.
- 성공 시 `https://<github-id>.github.io/<repository-name>/` 에 배포됩니다.

## 6) GitHub 연결 후 커밋 반영

```bash
git remote -v
# origin이 없다면
# git remote add origin https://github.com/<github-id>/<repository-name>.git

git push -u origin main
```

이미 origin이 연결되어 있으면 아래만 실행하면 됩니다.

```bash
git push
```
