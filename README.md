# Open Lightroom

모바일 우선의 비파괴 사진 편집기 초기 버전입니다. 원본 사진은 브라우저에만 유지하고, 편집값(레시피)만 변경합니다. 프리셋은 LocalStorage에 저장되며 선택한 편집 영역과 강도를 적용할 수 있습니다.

## 현재 포함된 기능

- JPEG, PNG, WebP, HEIC/HEIF 선택 및 Canvas 미리보기/내보내기
- Light, Color, HSL, Effects, Detail, Crop(회전·비율) 편집 레시피 UI
- 보정 초기화, JPEG 내보내기
- 프리셋 생성, 포함 영역 선택, 기기 내 저장, 적용 강도, 수정, 삭제
- PWA 매니페스트 및 Cloudflare Workers 정적 자산 설정

## 실행 및 Cloudflare 배포

```bash
npm install
npm run dev
npm run check
npm run deploy
```

Cloudflare 대시보드에서 GitHub 저장소를 연결하는 경우에는 빌드 명령을 `npm run build`, 배포 출력 폴더를 `dist`로 설정하세요. 프리셋과 편집 레시피는 현재 기기 브라우저에만 저장됩니다. 계정 동기화, RAW 디코딩, AI 마스크는 다음 단계에서 R2/D1 및 WebAssembly 처리 파이프라인으로 추가할 수 있습니다.
