# YEOBAEK (여백) - Fragrance Brand Website 🌿

> "채움보다 비움으로, 여백"
> 비움과 채움의 미학, 달항아리에서 영감을 받은 프래그런스 브랜드 **여백 (YEOBAEK)** 의 공식 랜딩 페이지입니다.

## 🔗 Demo
이 저장소를 **GitHub Pages**로 배포하시면 완성된 웹사이트를 바로 확인하실 수 있습니다.
👉 **[배포된 사이트 보기 (Live Demo)](https://um38s.github.io/yeaback/)**

---

## ✨ Key Features & Design
1. **정갈한 미니멀리즘 (Minimalist Aesthetics)**
   * 화이트(`var(--c-white)`)와 오프화이트 베이스(`var(--c-offwhite)`), 그리고 라이트 브라운(`var(--c-brown-light)`) 포인트 컬러를 활용하여 달항아리처럼 따뜻하고 여유로운 분위기를 연출했습니다.
   * 깔끔한 2단/3단 그리드 시스템을 기반으로 여백(Negative Space)을 최대한 살렸습니다.
2. **고급스러운 타이포그래피 (Typography)**
   * **영문 타이틀**: `Playfair Display` (Serif)
   * **한글 본문**: `Noto Serif KR` (Myeongjo)
   * 여백의 미를 해치지 않는 얇은 명조 폰트로 정갈한 브랜드 철학을 담아냈습니다.
3. **타이포그래픽 모션 그래픽 (Typographic Motion)**
   * 메인 화면의 대제목 'YEOBAEK' 알파벳 각 글자가 독립적인 Y축 각도를 가지며 유려하게 연속 회전(Continuous 3D Y-Axis Rotation)합니다.
4. **부드러운 스크롤 애니메이션 (Smooth Scroll UX)**
   * GSAP(`ScrollTrigger`)를 사용하여 페이지 스크롤에 맞춰 제품과 텍스트가 자연스럽게 떠오르는 페이드인(Fade-in) 및 페이드업(Fade-up) 애니메이션을 구현했습니다.
5. **제품 영상 연출 (Ping-Pong Video Loop)**
   * 향수 보틀(No.02) 소개 부분에 시네마틱 영상을 배치했습니다. 영상 재생이 완료되면 자연스럽게 역재생(Reverse)되어 끊김 없는 핑퐁(Boomerang) 루프를 그립니다.

---

## 💻 Tech Stack
* **HTML5** (시맨틱 마크업)
* **CSS3** (반응형 웹, CSS Variables, 3D Transform, Flex/Grid Layout)
* **JavaScript (Vanilla JS)**
* **GSAP & ScrollTrigger** (부드러운 타이포그래피 모션 및 스크롤 애니메이션)

---

## 📂 Project Structure
```text
yeobaek/
├── img/                # 웹사이트 구현에 사용된 고해상도 향수 이미지 및 영상 에셋
├── index.html          # 메인 랜딩 페이지 구조
├── style.css           # 브랜드 컬러, 타이포그래피, 반응형 레이아웃 스타일링
├── script.js           # GSAP 애니메이션 (타이포 모션, 스크롤 트리거) 및 비디오 제어
└── README.md           # 프로젝트 문서
```

---

*Designed and Developed for YEOBAEK Fragrance. 2026.*
