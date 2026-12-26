---
title: "LICENSES"
description: "핏로그 대시보드에 사용한 서드파티 라이선스"
type: 참고
created: 2026-12-19
updated: 2026-12-19
tags:
  - 앱개발
  - 라이선스
---
# 서드파티 라이선스

- **BodyParts3D** (`muscle_model.js`의 3D 근육 모델): "BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International". 원본 OBJ를 합치고 단순화(정점 클러스터링)해 변환함. 광배근·복직근은 원본에 없어 피부 메시 위 근사 영역으로 만들었음. 출처: https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html
- **Three.js r147** (MIT), **OrbitControls**: CDN(jsDelivr) + SRI로 불러옴.
- **Chart.js 4.4.4** (MIT): CDN + SRI.

모델 다시 만들기: BodyParts3D `isa_BP3D_4.0_obj_99.zip`, `isa_parts_list_e.txt`, `isa_element_parts.txt`를 새 폴더에 내려받아 풀고 (`<폴더>/y/isa_BP3D_4.0_obj_99/`), `BP3D_DIR=<폴더> node tools/build_muscle_model.mjs muscle_model.js`.
- **에이투지체(A2z)** (`fonts/A2z-SemiBold.woff2`, `A2z-ExtraBold.woff2`): 오토노머스에이투지 x 이주임, SIL Open Font License(OFL). 헤더 "득근득근, 핏로그"에 사용. 출처: https://noonnu.cc/en/font_page/1778
