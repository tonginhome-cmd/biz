# 통인익스프레스 홈페이지

정적 HTML/CSS/JavaScript로 구성된 통인익스프레스 홈페이지입니다.

## 로컬 미리보기

```powershell
python -m http.server 4173
```

브라우저에서 `http://127.0.0.1:4173`을 엽니다.

## GitHub Pages 배포

1. GitHub에서 새 저장소를 생성합니다.
2. 저장소의 **Settings > Pages**에서 배포 Source를 `GitHub Actions`로 선택합니다.
3. `main` 브랜치에 변경 사항을 push하면 `.github/workflows/pages.yml`이 자동으로 배포합니다.

