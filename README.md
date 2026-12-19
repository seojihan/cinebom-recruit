# 씨네봄 회사 사이트 (회사 소개 · 감독·평론가 지원 · 작품과 판권)

> **포트폴리오용 예시 사이트입니다.** [포스트릭스](https://seojihan.github.io/postrix-website/portfolio/cinebom.html)가 만든 작업을 보여 주려고 공개해 두었습니다. 화면의 사업자 정보와 연락처는 모두 예시이고, 문의와 지원서는 어디에도 전송되지 않습니다 (`config.js`의 `demo: true`, `assets/demo.js`).

정적 HTML/CSS/JavaScript 사이트입니다. 깃허브 페이지로 공개합니다. 첫 화면(`index.html`)은 씨네봄 회사 소개이고, 위쪽 메뉴의 '감독·평론가 지원'이 2기 정식 감독·평론가 모집 안내(`recruit.html`)로 이어집니다. 주소는 예전 그대로 `https://seojihan.github.io/cinebom-recruit/` 이라 명함 QR도 그대로 씁니다.

정식 감독 모집은 도전관의 유튜브 출품 절차와 별도로 진행하며, 감독은 작품 제작·연재와 다른 작품 평론에 참여할 수 있습니다.

| 파일 | 내용 |
|---|---|
| `index.html` | 회사 사이트 뼈대. 첫 화면은 회사 소개 (회사 정보·사명·핵심 가치, 하는 일, 상영 작품 범위, 상영관, 함께하는 사람들, 수익 구조, 작품이 가는 길, 운영 원칙, 현황과 일정, 운영하는 곳, 협력). `#works` 작품과 판권 (검색, 진행 상태·구분·형식·허락한 권리·지역 필터, 정렬), `#work-<id>` 작품 상세, `#contact` 문의. '씨네봄 상영관' 버튼은 아직 출시 전이라는 안내 창을 엽니다 |
| `assets/site-i18n.js` | 회사 사이트의 화면 문구. 한국어 · English · 日本語 · 繁體中文 (`?lang=en`, `ja`, `zh` 주소로 바로 열 수 있음) |
| `assets/site-data.js` | 회사 사이트의 내용 (회사 소개서 기준 표·목록, 문의 종류, 필터 선택지, 작품). **작품 6편과 수상·평점·자료는 모두 예시**이며, 첫 판매작이 정해지면 `works`를 바꿉니다 |
| `assets/site.js`, `assets/site.css` | 회사 사이트 동작과 모양. 문의는 저장하지 않고 메일 창(메일 앱 · Gmail · 내용 복사)을 보여 줍니다. 예시 사이트라 실제로는 보내지 않습니다 |
| `assets/stills/*.jpg` | 예시 작품의 스틸 (포스터에서 잘라 낸 예시 이미지) |
| `recruit.html` | 정식 감독·평론가 모집 안내 (활동 구조, 최신 화면 예시, 지원 절차, 심사 기준, 묻고 답하기). 예전 `index.html` |
| `director.html` | 정식 감독 지원서 (작품 계획 · 평론 활동 의향 · 마음가짐 · 작업 방식 · 1분 이내 예고편 첨부) |
| `critic.html` | 평론가 지원서 (영화 《원스》 · 시리즈 《도깨비》 별점 · 한 줄 평 · 평론) |
| `thanks.html` | 제출 뒤 나오는 감사 화면 |
| `privacy.html` | 지원자 개인정보 처리방침 |
| `config.js` | 이름 · 문의 메일(예시) · 예시 모드(`demo`) · 접수 주소(비워 둠) · 첨부 크기 · 글자 수 기준 |
| `assets/demo.js` | 예시 사이트 안내 띠, 메일 · 전화 링크를 눌렀을 때 안내 |
| `assets/screenshots/*.jpg` | 캐러셀에 쓰는 씨네봄 실제 화면 |

## 지원서 제출 (예시)
예시 사이트라 '지원서 제출하기'를 눌러도 아무 데도 보내지 않고, 접수 완료 화면만 예시로 보여 줍니다. 처음 운영할 때는 구글 Apps Script 접수기로 Gmail · 드라이브 · 시트에 지원서를 모았지만, 지금은 그 연결을 끊었습니다 (`submitEndpoint` 비움).

## 깃허브 페이지
Settings → Pages → Branch를 `main` / `(root)`로 정해 두었습니다. 주소는 `https://<계정>.github.io/<저장소>/` 입니다.

## 홍보 링크 (어디서 왔는지 알기)
채널마다 주소 끝에 `?from=이름`을 붙여서 올리세요. 모집 홍보는 `recruit.html`로 바로 보내는 링크가 좋습니다. 회사 소개 첫 화면으로 들어와도 이름은 똑같이 기억합니다. 그 링크로 들어와 지원하면 지원서와 시트의 '들어온 링크' 칸에 그 이름이 남습니다 (60일 동안 기억).

| 올리는 곳 | 링크 |
|---|---|
| 링크드인 | `https://seojihan.github.io/cinebom-recruit/recruit.html?from=linkedin` |
| 인스타그램 | `…/recruit.html?from=instagram` |
| 디스코드 · 오픈채팅 | `…/recruit.html?from=discord`, `…/recruit.html?from=openchat` |
| 대외활동 사이트 | `…/recruit.html?from=linkareer`, `…/recruit.html?from=thinkgood` |
| 1:1 제안 메시지 | `…/recruit.html?from=dm` |

지원서에는 '어디서 알게 되셨나요?'(선택) 칸도 있습니다.

## 링크 미리보기
카카오톡 · 링크드인 등에 첫 화면 주소를 붙이면 `assets/og-home.jpg`(1200×630, 회사 소개)가, 모집 안내와 지원서 주소를 붙이면 `assets/og-v3.jpg`(정식 감독·평론가 모집)가 보입니다. 미리보기 태그는 사이트 주소를 그대로 적어 두었으니, 저장소 이름이나 주소를 바꾸면 네 HTML 파일(`index.html`, `recruit.html`, `director.html`, `critic.html`)의 `og:` 줄도 같이 바꾸세요.

## 고칠 때
파일을 고치고 다시 올리면(커밋 → 푸시) 1~2분 뒤 사이트에 반영됩니다. 문구는 대부분 `config.js`와 각 HTML 파일에 있습니다.
