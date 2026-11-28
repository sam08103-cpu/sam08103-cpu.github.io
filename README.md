# 리치킹덤 웹앱 · GitHub Pages

`https://sam08103-cpu.github.io/` — 리치킹덤(킹덤)이 만든 웹앱 24개를 한 곳에 모아 둔 공개 사이트입니다.
루트는 앱 허브이고, 앱마다 하위 폴더(`/exam/`, `/cut4/` …)에 설치형 PWA로 들어 있습니다.

## 들어가는 곳

| 앱 | 주소 |
| --- | --- |
| 리치킹덤 앱 허브 (루트) | https://sam08103-cpu.github.io/ |
| 내신 마스터 | /exam/ |
| 스레드 스튜디오 | /threads/ |
| 카드뉴스 메이커 | /cardnews/ |
| 숏폼 메이커 | /shorts/ |
| 크리에이터샵 스타일링 | /fitting/ |
| 모션그래픽 메이커 | /motion/ |
| 상품 모션 메이커 | /shop-motion/ |
| 3D 폰 목업 메이커 | /mockup/ |
| 인생네컷 자르기 | /cut4/ |
| 4-Cut Photo Splitter (EN) | /cut4en/ |
| EXIF·모자이크 | /mosaic/ |
| 링크청소 | /cleanurl/ |
| PDF상자 | /pdfimg/ |
| 이미지 다이어트 | /imgopt/ |
| QR새김 | /qr/ |
| 비율 리사이즈 | /fitratio/ |
| 워터마크 도장 | /watermark/ |
| 포토 프레임 | /frame/ |
| 수익·정산 트래커 | /income/ |
| 실수령액·수수료 역산기 | /netcalc/ |
| 청월 연애사주 | /love-saju/ |
| 2027 신년 사주 위젯 | /saju2027/ |
| 부업·대박 복채방 | /bokchae/ |
| 대한민국 랜덤 인생 | /korlife/ |

토스 미니앱 2종(청월 연애사주, 오늘의운세 행운숫자)은 토스 안에서 도는 앱이라 허브 카드에서 토스 링크로 연결됩니다.

## 이 저장소의 성격

- **백업 + 예비 배포처**입니다. 원본은 기존 `deed.page`에 그대로 살아 있고, 이 저장소는 그 사본입니다.
  두 곳 모두 같은 앱을 서비스하므로, 한쪽이 막히거나 슬롯이 정리돼도 앱과 소스가 남습니다.
- 배포된 파일은 `deed.page` 라이브 버전과 **파일 단위로 바이트 동일**합니다(각 앱 `index.html`, `sw.js`, `manifest.webmanifest`, 아이콘).
  로컬 소스가 없던 5개(saju2027, cardnews, love-saju, shorts, fitting)도 라이브에서 내려받아 deed.page가 끼워 넣던 배지·비콘만 걷어낸 뒤 원본 해시와 일치함을 확인했습니다.
- 앱은 전부 상대 경로 기반이라 하위 폴더에서 그대로 동작하고, 폴더마다 자체 서비스워커(`sw.js`)로 오프라인 설치가 됩니다.
  루트 서비스워커는 허브 파일에만 관여하도록 막아 두어 하위 앱을 가로채지 않습니다.

## 고칠 때

1. `apps/<앱>-richkingdom/` 소스를 고치고 `python3 build.py`로 `site.tar.gz`를 만듭니다.
2. 이 저장소의 같은 폴더(`/<앱>/`) 내용을 새 파일로 바꿉니다.
3. 바꾼 앱의 `sw.js` 안 `CACHE` 이름을 한 단계 올려야 기기에 남은 옛 파일이 갱신됩니다.
4. 원본 `deed.page`에도 같이 올릴지 정합니다(둘을 같은 상태로 두는 편이 안전합니다).

`.nojekyll` 파일이 있어 GitHub Pages가 Jekyll 처리를 건너뜁니다. 지우지 마세요.
