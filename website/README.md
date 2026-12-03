# 말끄미 공식 홈페이지

순수 HTML · CSS · JavaScript로 구성된 단일 화면 공식 다운로드 페이지입니다.

## 배포 파일 링크 연결 방법

`website/script.js` 상단의 `RELEASE_CONFIG.downloadUrl`에 업로드하신 `.exe` 직링크(GitHub Releases 등)를 입력하면 **Windows 다운로드** 버튼 클릭 시 즉시 다운로드가 시작됩니다.

```js
const RELEASE_CONFIG = {
  version: "v1.0.0",
  fileName: "캡스톤WPF.exe",
  sizeLabel: "42.6 MB",
  downloadUrl: "https://github.com/사용자아이디/저장소/releases/download/v1.0.0/Malkkeumi.exe",
};
```
