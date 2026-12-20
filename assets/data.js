/* =========================================================================
   모아픽 · Moapick — 프롬프트 데이터
   -------------------------------------------------------------------------
   카드를 추가하려면 이 객체에 항목을 하나 더 넣으면 됩니다.
   id는 상세/프롬프트 페이지 주소(detail.html?id=...)에 그대로 쓰입니다.
   ========================================================================= */
window.MOAPICK_PROMPTS = {
  /* ------------------------------------------------------------------ */
  "fabric-4cut": {
    id: "fabric-4cut",
    emoji: "🧵",
    title: "원단·디테일 4컷 프롬프트",
    cardSummary:
      "거울 착샷 1장으로 원단 짜임·카라·지퍼·소매·밑단 마감 4분할 매크로 컷 생성",
    badges: ["무료", "인기"],
    tools: "제미나이 · Google Flow",
    ratio: "1:1 정사각",
    hero: "assets/after-fabric.jpg",
    before: "assets/before-fabric.jpg",
    after: "assets/after-fabric.jpg",
    beforeLabel: "원본 · 매장 거울 착샷",
    afterLabel: "결과 · 원단·디테일 4컷",
    afterCaption:
      "같은 옷, 같은 색. 사람·거울·매장 배경만 빠지고 원단 짜임과 지퍼·소매 마감 디테일이 살아난 4분할 컷입니다.",
    summaryLong:
      "거울 앞에서 찍은 착샷 한 장이면 충분합니다. 사진 속 모델이 입은 옷의 원단·색감·부자재를 그대로 유지한 채, 상세페이지에 바로 넣을 수 있는 2×2 디테일 컷 1장을 만듭니다.",
    intro: [
      "상세페이지에서 구매를 결정하는 건 결국 두 번째, 세 번째 컷입니다. 원단이 어떤 짜임인지, 지퍼가 어떻게 달렸는지, 소매 시보리가 어떻게 마감됐는지 보여 주는 컷이요.",
      "그 컷을 찍으려면 옷을 다시 세팅하고, 매크로 렌즈를 들고, 조명을 잡아야 합니다. 이 프롬프트는 그 과정을 사진 한 장으로 줄입니다. 매장에서 거울로 찍어 둔 착샷만 있으면 됩니다.",
    ],
    whatIn: [
      "착샷 또는 옷 사진 1장 (거울 셀카, 매장에서 찍은 사진 모두 가능)",
      "옷 전체가 보이면 더 좋지만, 상반신만 보여도 원단·부자재 컷은 나옵니다",
      "제미나이(나노바나나) 또는 Google Flow 이미지 생성 화면",
    ],
    whatOut: [
      "1:1 정사각 4분할 그리드 1장 — 좌상단 원단 매크로 / 우상단 카라·어깨 / 좌하단 지퍼·단추·포켓 / 우하단 소매 끝·밑단 마감",
      "웜 오프화이트 스튜디오 배경, 자연광 느낌의 균일한 조명",
      "사람·거울·옷걸이·가격표·로고가 제거된 상태",
      "상세페이지 상단이나 중간에 그대로 넣을 수 있는 비율",
    ],
    steps: [
      "제미나이 또는 Google Flow를 열고, 아래 프롬프트를 복사해 붙여넣습니다.",
      "사진 1장을 첨부하고 전송합니다. (옷 색이 실제와 가장 비슷하게 나온 사진을 고르세요)",
      "마음에 드는 컷이 나올 때까지 2~3번 다시 돌립니다. 같은 프롬프트라도 매번 조금씩 다르게 나옵니다.",
    ],
    limits: [
      "원본 사진의 조명이 강하면 결과 색도 그 조명을 따라갑니다. 형광등 아래에서 누렇게 찍힌 사진은 결과도 누렇게 나올 수 있어요.",
      "가격표·로고·워터마크는 프롬프트에서 제거를 지시했지만 100% 지워지지 않을 때가 있습니다. 가격표는 접거나 잘라서 넣는 편이 안전합니다.",
      "원단이 흐릿하게 찍힌 사진은 결과도 뭉개집니다. 30cm 이내 접사 컷을 한 장 더 넣으면 훨씬 선명해집니다.",
      "옷에 한글 텍스트가 프린트돼 있었다면 글자가 깨질 수 있습니다.",
    ],
    faq: [
      {
        q: "얼굴이 나오는 사진만 있어도 되나요?",
        a: "됩니다. 사진 속 모델이 입은 옷만 기준으로 원단과 부자재를 다시 그립니다. 얼굴·손은 결과에서 모두 빠집니다.",
      },
      {
        q: "결과가 매번 똑같이 나오나요?",
        a: "아니요. 같은 사진, 같은 프롬프트라도 컷 구성이 조금씩 달라집니다. 2~3번 돌려서 가장 좋은 걸 고르는 방식이 편합니다.",
      },
      {
        q: "돈이 드나요?",
        a: "프롬프트는 무료입니다. 제미나이 무료 버전에서도 이미지 생성이 되지만, 하루 생성 횟수 제한이 있어요(계정 상태에 따라 다름).",
      },
      {
        q: "하의나 원피스에도 쓸 수 있나요?",
        a: "됩니다. 프롬프트에 '상의/아우터/하의 중 해당 상품'으로 적혀 있어서, 사진 속 메인 의류를 알아서 기준으로 잡습니다.",
      },
      {
        q: "결과 이미지 사이즈는 얼마인가요?",
        a: "1:1 정사각으로 나옵니다. 860px 상세페이지 폭에 넣어도 충분한 해상도로 생성됩니다.",
      },
    ],
    file: "모아픽-원단-디테일-4컷-프롬프트.txt",
    prompt: `첨부한 사진 속 모델이 착용한 메인 의류(상의/아우터/하의 중 해당 상품)의 원단, 색감, 짜임, 부자재, 봉제 디테일을 100% 동일하게 유지해서, 쇼핑몰 상세페이지에 바로 쓸 수 있는 '4분할 원단·디테일 클로즈업 사진' 1장을 만들어 줘.

[레이아웃 및 구성]
- 1:1 정사각형 비율의 깔끔한 2×2 4분할 그리드(각 컷 사이는 얇고 깨끗한 흰색 선으로 구분).
- 좌측 상단: 원단의 조직감과 텍스처(니트 골지, 직조, 기모감 등)가 선명하게 보이는 초근접 매크로 컷.
- 우측 상단: 카라·네크라인·어깨 봉제선이 잘 보이도록 깔끔하게 펼쳐 찍은 플랫레이(바닥 컷).
- 좌측 하단: 지퍼, 단추, 포켓, 자수/와펜 등 핵심 부자재가 돋보이는 클로즈업 컷.
- 우측 하단: 원본 그대로의 소매 끝과 밑단 마감이 겹쳐 보이도록 정돈한 플랫레이 컷(시보리·밴드가 있는 옷이면 그 마감이, 없는 옷이면 원본처럼 깔끔하게 마감된 소매 끝이 보이게).

[디테일 보존 — 임의 생성 금지]
- 원본 사진에 실제로 있는 마감만 그대로 보여 줘. 원본에 없는 소매 시보리(리브 밴드)·밑단 밴드·포켓·스트링·안감을 새로 만들거나 덧붙이지 마.
- 지퍼는 원본의 형태 그대로 유지해 줘. 지퍼 종류(하프집업·풀집업), 이빨 굵기, 슬라이더 모양, 지퍼 라인 위치와 길이를 바꾸거나, 없던 지퍼·단추를 추가하지 마.
- 소매 끝과 밑단은 원본 사진에서 보이는 마감 그대로(시보리가 있으면 시보리, 없으면 밴드 없는 단마감·봉제선) 재현하고, 접어 올리거나 밴드를 덧대어 형태를 바꾸지 마.
- 원본에 없는 디테일이 생겼다면 지우고, 판단이 어려우면 원본 사진을 그대로 따르는 쪽을 선택해 줘.

[배경 및 조명]
- 배경: 잡티 없는 깨끗한 웜 오프화이트(크림 화이트) 스튜디오 배경.
- 조명: 부드럽고 균일한 자연광 스타일의 스튜디오 조명, 과한 그림자나 빛 번짐 없이 원단 색감이 실제와 똑같이 보이게 표현.

[제거할 요소]
- 사람, 손, 거울, 행거, 옷걸이, 매장 배경, 가격표, 브랜드 로고 텍스트, 워터마크는 모두 완전히 제거해 줘.`,
  },

  /* ------------------------------------------------------------------ */
  "ghost-mannequin": {
    id: "ghost-mannequin",
    emoji: "👻",
    title: "3D 고스트 마네킹 컷 프롬프트",
    cardSummary:
      "사람·옷걸이·배경 없이 입체 핏만 살린 흰 배경 고스트 컷 생성",
    badges: ["무료", "인기"],
    tools: "제미나이 · Google Flow",
    ratio: "4:5 세로",
    hero: "assets/after-ghost.jpg",
    before: "assets/before-ghost.jpg",
    after: "assets/after-ghost.jpg",
    beforeLabel: "원본 · 거울 착샷",
    afterLabel: "결과 · 고스트 마네킹 컷",
    afterCaption:
      "사람·가방·옷걸이가 빠지고, 입었을 때의 어깨·소매 볼륨만 남은 흰 배경 컷입니다. 4:5 세로라 상세페이지 상단에 바로 들어갑니다.",
    summaryLong:
      "옷걸이에 걸면 납작하고, 바닥에 눕히면 핏이 안 보입니다. 이 프롬프트는 사진 속 옷만 뽑아 '투명 마네킹이 입은 것처럼' 입체감을 살린 흰 배경 컷으로 만들어 줍니다.",
    intro: [
      "아우터는 특히 핏이 중요합니다. 어깨가 어디서 떨어지는지, 소매가 얼마나 부푸는지, 밑단이 어떻게 잡히는지 — 이게 보여야 고객이 사이즈를 상상합니다.",
      "그런데 옷걸이 컷은 납작하고, 마네킹은 얼굴·손이 걸리고, 모델 컷은 비용과 일정이 듭니다. 고스트 마네킹은 그 사이의 답입니다.",
    ],
    whatIn: [
      "옷을 입고 찍은 사진 1장 (거울 셀카, 스튜디오 컷 모두 가능)",
      "가방·모자 같은 소품이 함께 있어도 됩니다 — 결과에서 제거됩니다",
      "제미나이(나노바나나) 또는 Google Flow 이미지 생성 화면",
    ],
    whatOut: [
      "순수 흰색(#FFFFFF) 배경의 4:5 세로 컷 1장",
      "사람·얼굴·손·가방·옷걸이·배경 소품이 모두 제거된 상태",
      "카라 안쪽 목 부분까지 자연스럽게 이어지는 고스트 마네킹 처리",
      "원단 질감·봉제선·지퍼·단추·포켓·스트링이 원본 그대로 유지된 입체 실루엣",
    ],
    steps: [
      "제미나이 또는 Google Flow를 열고 아래 프롬프트를 붙여넣습니다.",
      "옷이 가장 잘 보이는 사진 1장을 첨부해 전송합니다.",
      "카라나 어깨가 어색하면 '카라 안쪽 목 부분을 자연스럽게', '어깨 볼륨을 조금 더 크게'처럼 한 줄 덧붙여 다시 돌립니다.",
    ],
    limits: [
      "팔을 내리고 찍은 사진은 소매 안쪽이 가려져 결과도 뭉개질 수 있습니다. 팔을 살짝 벌린 사진이 유리합니다.",
      "벨트·스트링처럼 가는 부자재는 생성 과정에서 사라지거나 끊겨 보일 때가 있습니다.",
      "원단이 광택 있는 소재(레더·코팅)라면 하이라이트가 과하게 들어갈 수 있습니다.",
      "4:5 세로로만 나옵니다. 가로 컷이 필요하면 프롬프트의 비율 문구를 바꿔서 사용하세요.",
    ],
    faq: [
      {
        q: "아우터가 아니어도 되나요?",
        a: "됩니다. 니트·셔츠·원피스도 가능합니다. 다만 원피스처럼 형태가 긴 옷은 밑단이 잘릴 수 있어 프롬프트에 '전체 길이가 모두 보이게'를 덧붙이는 편이 좋습니다.",
      },
      {
        q: "옷걸이에 걸린 사진으로도 되나요?",
        a: "됩니다. 다만 옷걸이 자국이나 어깨 솔기가 접혀 있으면 결과에도 남을 수 있어, 사람이 입은 사진 쪽이 결과가 좋습니다.",
      },
      {
        q: "흰 배경이 완전히 똑같이 나오나요?",
        a: "거의 흰색으로 나오지만, 컷 가장자리에 아주 옅은 회색 그림자가 남을 때가 있습니다. 상세페이지에 넣을 때는 문제없는 수준입니다.",
      },
      {
        q: "브랜드 로고가 옷에 있으면요?",
        a: "프롬프트에 로고 제거를 넣지 않았습니다. 로고를 지우면 오히려 원본과 달라져서예요. 필요하면 '브랜드 로고 텍스트는 제거'를 한 줄 추가하세요.",
      },
    ],
    file: "모아픽-고스트-마네킹-프롬프트.txt",
    prompt: `첨부한 사진 속 아우터(또는 상의)만 단독으로 추출해, 투명 마네킹이 착용한 듯한 3D 입체 고스트 마네킹 컷으로 제작해 줘.

- 사람, 얼굴, 손, 가방, 옷걸이, 배경 소품은 모두 완전히 제거
- 순수 흰색(#FFFFFF) 스튜디오 배경, 정면 수평 구도(4:5 비율)
- 바닥에 눕혀 놓은 납작한 사진이 아니라, 실제 사람이 입었을 때처럼 카라·어깨·소매·밑단의 입체 볼륨감과 자연스러운 실루엣을 그대로 살릴 것
- 칼라 안쪽 목 부분까지 자연스럽게 이어지는 고스트 마네킹 처리
- 원단 질감, 봉제선, 지퍼·단추·포켓·스트링 등 디테일과 색감을 원본 그대로 유지하고, 은은한 스튜디오 확산광으로 고급 쇼핑몰 상품컷처럼 깔끔하게 연출`,
  },

  /* ------------------------------------------------------------------ */
  "flatlay-ootd": {
    id: "flatlay-ootd",
    emoji: "🧥",
    title: "코디 플랫레이(OOTD) 프롬프트",
    cardSummary: "따뜻한 크림 톤 바닥 + 왼쪽 위 창가 햇살·창살 그림자로 만드는 코디 풀셋 플랫레이 컷 생성",
    badges: ["무료"],
    tools: "제미나이 · Google Flow",
    ratio: "3:4 세로",
    hero: "assets/after-flatlay.jpg",
    before: "assets/before-flatlay.jpg",
    after: "assets/after-flatlay.jpg",
    beforeLabel: "원본 · 매장 거울 착샷",
    afterLabel: "결과 · 코디 플랫레이",
    afterCaption:
      "거울 착샷 속 카키 패딩과 블랙 팬츠는 그대로, 어울리는 니트 머플러·미니 백·앵클 부츠까지 매칭된 크림 톤 창가 플랫레이 컷입니다.",
    summaryLong:
      "상세페이지에 착샷만 쭉 이어 붙이면 고객은 '이 옷 뭐랑 입지?'에서 멈춥니다. 이 프롬프트는 거울 착샷 1장으로, 따뜻한 크림 톤 바닥에 왼쪽 위 창가 햇살과 창살 그림자가 지는 코디 풀셋 플랫레이 컷을 만듭니다.",
    intro: [
      "코디 연출컷 한 장이 들어가면 페이지의 리듬이 달라집니다. 착샷 → 디테일 → 코디 컷 → 사이즈 순으로 이어지면, 고객이 스타일링을 상상한 상태로 구매 버튼을 보게 됩니다.",
      "문제는 준비입니다. 패딩 하나 찍기도 바쁜데 머플러, 미니 백, 부츠까지 챙겨서 바닥에 세팅할 시간은 없습니다. 이 프롬프트는 사진 속 옷과 소품을 살리고, 어울리는 아이템을 AI가 채워 넣습니다.",
    ],
    whatIn: [
      "거울 착샷(거울 셀카) 또는 옷 단독 사진 1장 — 매장에서 찍은 거울 샷도 됩니다",
      "사진 속에 가방·머플러 같은 소품이 있으면 함께 살려서 활용합니다",
      "옷 전체와 색이 가장 정확하게 보이는 사진일수록 결과가 좋습니다",
      "제미나이(나노바나나) 또는 Google Flow 이미지 생성 화면",
    ],
    whatOut: [
      "위에서 비스듬히 내려다본 하이앵글 플랫레이 컷 1장 (3:4 세로)",
      "따뜻한 크림 톤 매트 바닥 + 왼쪽 위 창가 자연광 + 부드러운 창살(창틀) 그림자",
      "메인 의류 중심, 사진 속 하의에 어울리는 니트 머플러·미니 백·앵클 부츠가 여백 있게 스타일링된 구성",
      "인물·거울·휴대폰·옷걸이·마네킹·텍스트·워터마크가 없는 룩북 스타일",
    ],
    steps: [
      "제미나이 또는 Google Flow를 열고 아래 프롬프트를 붙여넣습니다.",
      "거울 착샷 1장을 첨부해 전송합니다. (옷 색이 정확한 사진을 고르세요)",
      "마음에 드는 컷이 나올 때까지 2~3번 다시 돌립니다. 창살 그림자 방향이 어색하면 '창살 그림자를 더 부드럽게' 한 줄을 덧붙여 다시 돌리세요.",
    ],
    limits: [
      "사진에 없는 소품은 AI가 새로 만듭니다. 실제 판매하지 않는 아이템이 들어가면 오해를 살 수 있으니, 코디 아이템은 '함께 코디한 제안' 정도로 보이게 쓰는 편이 안전합니다.",
      "창가 햇살의 세기와 창살 그림자 모양이 컷마다 조금씩 달라집니다. 한 페이지에 여러 장을 넣을 때는 톤이 비슷한 것끼리 골라 주세요.",
      "옷이 크림·아이보리처럼 밝으면 크림 톤 바닥과 대비가 약해 밋밋해 보일 수 있습니다. 그럴 때는 프롬프트의 바닥 톤을 한 단계 어둡게 바꿔 보세요.",
      "거울 셀카는 휴대폰과 손이 옷 앞을 가리고 있으면 그 부분이 뭉개질 수 있습니다. 옷 대부분이 보이는 사진이 유리합니다.",
      "원본에 없는 그림자나 반사가 생길 수 있습니다.",
    ],
    faq: [
      {
        q: "코디 아이템을 지정할 수 있나요?",
        a: "됩니다. 프롬프트 끝에 '하의는 연청 데님, 신발은 블랙 로퍼로'처럼 한 줄 덧붙이면 그 방향으로 나옵니다.",
      },
      {
        q: "실제로 파는 코디 상품이 없어도 되나요?",
        a: "됩니다. 다만 실제로 팔지 않는 아이템이 크게 보이면 문의가 올 수 있습니다. 상세페이지에는 '스타일링 예시' 한 줄을 붙여 두는 편을 권합니다.",
      },
      {
        q: "거울 셀카만 있어도 되나요?",
        a: "됩니다. 거울에 비친 사람·휴대폰은 결과에서 모두 빠지고 사진 속 옷만 기준으로 다시 그려집니다. 다만 휴대폰이 옷 앞을 많이 가린 사진은 그 부분이 뭉개질 수 있어요.",
      },
      {
        q: "바닥 톤을 바꿀 수 있나요?",
        a: "됩니다. '따뜻한 크림 톤 매트 바닥' 대신 '라이트 그레이 콘크리트'나 '우드 바닥'으로 바꿔 쓰면 분위기가 달라집니다. 왼쪽 위 창가 조명은 그대로 두는 편이 자연스럽습니다.",
      },
      {
        q: "패딩이 아닌 니트·셔츠에도 되나요?",
        a: "됩니다. 다만 니트는 접힌 모양이 중요해서 '자연스러운 주름 표현'을 강조하는 한 줄을 추가하면 결과가 좋아집니다.",
      },
    ],
    file: "모아픽-코디-플랫레이-프롬프트.txt",
    prompt: `첨부한 사진은 거울 앞에서 찍은 착샷이야. 사진 속 메인 의류(디자인, 원단 질감, 봉제선, 컬러, 핏, 디테일)는 변형 없이 그대로 유지하면서, 위에서 비스듬히 내려다본 하이앵글 코디 플랫레이 사진 1장을 3:4 세로 비율의 룩북 화보 스타일로 만들어 줘.

1. 배경과 조명: 따뜻한 크림 톤(아이보리 베이지)의 매트한 바닥 위에 옷을 가지런히 펼쳐 놓은 구도. 화면 왼쪽 위에 창가가 있고, 그 창으로 들어오는 자연스러운 햇살이 대각선으로 길게 비치면서 부드러운 창살(창틀) 그림자가 바닥과 옷 위에 은은하게 드리워지게 해 줘. 햇살은 따뜻하고 부드럽게, 과하게 날카롭거나 번지지 않게.
2. 배치: 메인 의류를 화면 중앙에 가장 크게, 지퍼를 잠근 단정한 상태로 펼쳐 놓고, 사진 속 하의는 그 아래에 자연스럽게 이어서 배치해 줘. 옷의 실루엣과 핏이 원본과 똑같이 보이게 하고, 색상·원단 광택·퀼팅·봉제선·부자재를 그대로 유지해 줘.
3. 코디 소품: 메인 의류와 어울리는 아이템을 여백 있게 함께 스타일링해 줘 — 크림/베이지 니트 머플러는 자연스럽게 뭉쳐서, 아이보리 미니 핸드백, 크림 톤 앵클 부츠. 소품이 옷을 가리지 않게 가장자리에 배치해 줘.
4. 촬영 퀄리티: 실제 한국 여성의류 쇼핑몰 룩북처럼 선명하고 사실적인 원단 질감과 입체감, 자연스러운 주름 표현. 인물·얼굴·손·거울·휴대폰·옷걸이·마네킹은 나오지 않게 하고, 콜라주나 분할 없이 한 장의 사진으로 만들어 줘. 텍스트·로고·워터마크는 넣지 말아 줘.`,
  },

  /* ------------------------------------------------------------------ */
  "lookbook-video": {
    id: "lookbook-video",
    emoji: "🎬",
    title: "누끼 → 착샷 · 착용 영상 세트 프롬프트",
    cardSummary:
      "누끼 의류 사진 1장으로 아이폰 거리 착샷 → 10초 착용 영상까지 두 단계로",
    badges: ["무료", "신규"],
    tools: "제미나이 · Google Flow",
    ratio: "3:4 · 9:16 세로형",
    hero: "assets/after-video-photo.jpg",
    before: "assets/before-video.jpg",
    after: "assets/after-video-photo.jpg",
    afterVideo: "assets/after-video.mp4",
    beforeLabel: "원본 · 누끼 의류 사진",
    afterLabel: "결과 · 10초 착용 영상",
    afterCaption:
      "누끼로 딴 패딩 한 장이 카페 거리 착샷이 되고, 이어서 반 바퀴 돌아 뒤태를 보여 주는 10초 영상까지 이어집니다. 옷 색·퀼팅 라인·지퍼·시보리는 원본 그대로입니다.",
    summaryLong:
      "누끼로 딴 옷 사진 한 장이면 됩니다. 그 옷을 입고 걷는 거리 스냅 1장을 만들고, 이어서 같은 옷으로 10초짜리 착용 영상을 뽑는 2단계 세트 프롬프트입니다. 릴스·쇼츠와 상세페이지 상단 영상 자리에 그대로 씁니다.",
    intro: [
      "누끼 사진은 옷 모양을 가장 정확하게 보여 줍니다. 그런데 고객이 사고 싶어지는 건 그 옷을 입고 걸어오는 장면이지요. 착샷을 찍으려면 모델·장소·시간이 필요하고, 영상은 그 세 배가 듭니다.",
      "이 세트는 그 두 단계를 프롬프트 두 개로 줄입니다. STEP 1에서 누끼를 겨울 카페 거리 착샷으로 바꾸고, STEP 2에서 그 착샷을 10초 착용 영상으로 넘깁니다. 옷 색·퀼팅·지퍼·시보리는 두 단계 모두에서 원본 그대로 유지하라고 못 박아 두었습니다.",
    ],
    whatIn: [
      "누끼(배경 제거)로 딴 의류 사진 1장 — 정면에서 옷 전체가 보이는 컷이 가장 좋습니다",
      "STEP 2에서는 STEP 1 결과 사진을, 필요하면 원본 누끼 사진도 함께 첨부합니다",
      "제미나이(이미지·영상 생성) 또는 Google Flow 화면",
    ],
    whatOut: [
      "STEP 1 · 한국 겨울 카페 거리를 걷는 3:4 세로 착샷 1장 (커피컵을 든 손, 다른 손은 주머니, 배경 블러 없음)",
      "STEP 2 · 같은 옷·같은 거리에서 걷다가 멈춰 반 바퀴 돌아 뒤태를 보여 주는 10초 세로 영상",
      "아이폰으로 찍은 듯한 흐린 날 플랫 조명, muted 색감, 옅은 필름 그레인",
      "소리 — 멀리 지나가는 차소리와 카페 문 밖으로 새어 나오는 은은한 캐롤",
    ],
    steps: [
      "제미나이 또는 Google Flow에 아래 STEP 1 프롬프트를 붙여넣고, 누끼 사진 1장을 첨부해 전송합니다.",
      "나온 착샷 중에서 옷 색과 실루엣이 원본과 가장 가까운 컷을 고릅니다. 2~3번 돌려 고르는 걸 전제로 하세요.",
      "STEP 2 프롬프트와 함께 고른 착샷을 첨부해 영상으로 변환합니다. 10초 안에 걷기 → 정지 → 반 바퀴 → 미소가 다 들어가야 하니, 동작이 잘렸으면 '동작을 조금 더 천천히'를 덧붙여 다시 돌립니다.",
      "완성된 영상은 .mp4로 저장해 릴스·쇼츠에 올리고, 상세페이지에는 영상의 한 프레임을 캡처해 대표 컷으로 쓰면 됩니다.",
    ],
    limits: [
      "영상은 한 번에 10초 안팎까지만 나옵니다. 더 길게 쓰려면 컷을 나눠 여러 번 생성한 뒤 이어 붙여야 합니다.",
      "옷 디테일은 이미지 단계보다 영상 단계에서 흐트러지기 쉽습니다. 지퍼나 시보리, 퀼팅 라인이 원본과 달라 보이면 그 영상은 버리는 편이 낫습니다.",
      "얼굴은 영상 컷마다 조금씩 달라집니다. 상세페이지에 착샷과 영상을 같이 넣을 때는 같은 회차에서 나온 결과끼리 맞춰 주세요.",
      "소리는 프롬프트대로 안 나올 때가 있습니다. 캐롤·차소리가 어색하면 무음으로 뽑아 따로 입히는 쪽이 안정적입니다.",
      "10초 영상 파일은 사진보다 훨씬 무겁습니다(수 MB). 상세페이지에 직접 넣기보다 릴스·쇼츠 업로드용으로 쓰고, 페이지에는 캡처 컷을 쓰는 편이 빠릅니다.",
      "배경에 한국어 간판이나 글자가 크게 들어가면 글씨가 깨질 수 있습니다.",
    ],
    faq: [
      {
        q: "누끼 사진이 없으면 어떻게 하나요?",
        a: "배경이 있는 옷 사진으로도 됩니다. 다만 배경까지 같이 따라와 결과가 흐트러질 수 있어, 무료 누끼 도구로 배경을 먼저 지운 사진을 쓰는 편이 훨씬 안정적입니다.",
      },
      {
        q: "영상은 어떤 도구로 만드나요?",
        a: "제미나이 영상 생성 또는 Google Flow에서 만들 수 있습니다. 제미나이 무료 계정은 영상 생성 횟수 제한이 이미지보다 빡빡하니, 착샷을 먼저 확정하고 영상은 마지막에 돌리는 순서를 권합니다.",
      },
      {
        q: "STEP 1만 쓰고 싶어요.",
        a: "됩니다. STEP 1은 그 자체로 거리 착샷 프롬프트입니다. 사진만 필요하면 STEP 2는 건너뛰세요.",
      },
      {
        q: "패딩이 아닌 옷에도 쓸 수 있나요?",
        a: "됩니다. 니트·코트·셔츠도 가능합니다. '퀼팅' 대신 그 옷의 특징(골지 짜임, 카라 모양, 단추 라인)을 유지하라고 프롬프트 한 줄만 바꿔 주세요.",
      },
      {
        q: "영상이랑 사진 속 얼굴이 달라 보여요.",
        a: "영상 모델은 매 컷 얼굴을 다시 그리기 때문에 생기는 차이입니다. STEP 2에서 '첨부한 착샷의 인물 얼굴과 헤어를 그대로 유지'를 한 줄 덧붙이면 조금 줄어듭니다.",
      },
      {
        q: "만든 영상을 판매 페이지에 써도 되나요?",
        a: "생성물의 사용 범위는 제미나이·Google Flow 각 도구의 약관을 따릅니다. 판매에 쓰기 전에 한 번 확인해 주세요.",
      },
    ],
    file: "모아픽-누끼-착샷-착용영상-세트-프롬프트.txt",
    prompt: `[STEP 1 · 누끼 1장으로 아이폰 거리 착샷 만들기]
첨부한 누끼 의류 사진의 디자인, 색상, 퀼팅/봉제선, 지퍼·단추·포켓·스트링, 소매·밑단 마감 디테일을 100% 동일하게 유지해서, 자연스러운 한국 여성 모델이 착용한 일상 거리 스냅 사진 1장을 만들어 줘.

- 모델 & 착장: 20대 후반~30대 초반 한국 여성, 자연스러운 어깨 길이 생머리(잔머리 유지). 한 손에 테이크아웃 종이컵 커피를 들고, 나머지 손은 주머니에 가볍게 넣은 포즈. 하의는 심플한 블랙 슬림 팬츠와 화이트 스니커즈.
- 배경: 한국 겨울 카페 거리 인도(통유리 카페 앞, 나무 벤치, 행인과 차가 살짝 보이는 일상적인 거리).
- 카메라 & 질감: Shot on iPhone 17 Pro Max, unedited iPhone photo, flat overcast light, muted colours, 배경 블러 없음(전경부터 배경까지 또렷하게), 자연스러운 피부 질감·잔머리·옷 주름, subtle film grain, candid ordinary moment, not an advertisement.
- 비율: 세로형 3:4 또는 9:16 (릴스·쇼츠·상세페이지용).

[STEP 2 · 만든 착샷으로 10초 착용 영상 만들기]
STEP 1에서 만든 착샷(필요 시 원본 누끼 사진도 함께)을 첨부해 영상으로 변환해 줘.

- 동작: 카페 앞 인도를 가볍게 걸어오다 카메라 앞에서 자연스럽게 멈춘 뒤, 천천히 한 바퀴/반 바퀴 뒤돌아서 허리 뒷라인과 아우터 뒷모습·후드 핏을 보여주고, 마지막에 고개를 살짝 돌려 옅게 미소 짓기.
- 의류 유지: 옷은 레퍼런스 사진 그대로 100% 유지(색감·지퍼·시보리·퀼팅·기장 변형 금지).
- 카메라: 사람이 손에 들고 따라 찍는 자연스러운 핸드헬드 움직임, 과한 슬로우모션·인위적 흔들림 없이 실제 아이폰 촬영 같은 리얼한 템포.
- 소리(오디오): 겨울 거리에서 멀리 차 지나가는 소리와 카페 문 밖으로 들리는 은은한 캐롤.
- 스타일: Shot on iPhone 17 Pro Max, unedited iPhone video, flat overcast light, muted colours, 배경 블러 없음, 피부 질감·잔머리·원단 주름, subtle film grain, candid ordinary moment, not an advertisement.`,
  },

  /* ------------------------------------------------------------------ */
  "bag-reel-set": {
    id: "bag-reel-set",
    emoji: "👜",
    title: "가방 실사 연출컷·숏츠 영상 세트 프롬프트",
    cardSummary:
      "가방 사진 1장으로 상세설명 → AI티 없는 실사 모델 연출컷 → 10초 숏츠·릴스 영상까지 세 단계로",
    badges: ["무료", "신규"],
    tools: "제미나이 · Google Flow",
    ratio: "9:16 세로형",
    hero: "assets/after-bag.jpg",
    cardImage: "assets/card-bag.jpg",
    before: "assets/before-bag.jpg",
    after: "assets/after-bag.jpg",
    afterVideo: "assets/after-bag-reel.mp4",
    afterVideoPosition: "50% 20%",
    beforeLabel: "원본 · 가방 단독 컷",
    afterLabel: "결과 · 10초 숏츠 영상",
    afterCaption:
      "흰 배경의 버건디 셔링백 한 장이 카페 거리에서 메고 걷는 실사 모델 컷이 되고, 이어서 가방 클로즈업 → 반 바퀴 회전 → 카페 앞 포즈까지 담긴 10초 세로 영상이 됩니다. 가죽 결·주름·스트랩 색은 원본 그대로입니다.",
    summaryLong:
      "가방 사진 한 장이면 됩니다. 사진 속 가방의 가죽 결·주름·스트랩·색감을 그대로 유지한 채, 상세설명 작성부터 AI티 없는 실사 모델 연출컷, 그 컷으로 만드는 10초 숏츠·릴스 영상까지 세 단계로 뽑는 세트 프롬프트입니다.",
    intro: [
      "가방은 메고 걸어 보여야 팔립니다. 어깨에 얹었을 때 크기가 어떤지, 스트랩이 어디에 떨어지는지, 걸을 때 주름이 어떻게 접히는지 — 단독 컷 한 장으로는 그게 잘 안 보입니다.",
      "그 연출컷과 영상을 모델도, 장소도, 촬영 시간도 없이 만드는 게 이 세트입니다. STEP 1에서 사진 속 가방을 기준으로 상세설명을 쓰고, STEP 2에서 실사 모델 연출컷을 뽑고(플라스틱 피부·인형 얼굴 같은 AI 느낌을 걷어내는 기준과 네거티브 프롬프트 포함), STEP 3에서 그 컷을 10초 세로 영상으로 넘깁니다.",
    ],
    whatIn: [
      "가방 단독 사진 1장 — 흰 배경 정면 컷이 가장 좋습니다 (각도·디테일 컷이 있으면 함께 첨부하면 설명이 더 정확해집니다)",
      "STEP 1은 사진 1장이면 되고, STEP 2·3은 같은 대화창에서 이어서 진행합니다",
      "STEP 3에서는 STEP 2에서 고른 연출컷을 첨부합니다",
      "제미나이(이미지·영상 생성) 또는 Google Flow 화면",
    ],
    whatOut: [
      "STEP 1 · 사진 속 가방 기준의 상세페이지 상세설명 (소재·색상·디테일·수납·코디 제안·관리 문구)",
      "STEP 2 · 카페 거리를 걷는 9:16 세로 실사 모델 연출컷 1장 — 모공·잔털·잔머리·눈빛까지 실제 사진처럼",
      "STEP 3 · 걷기 → 가방 클로즈업 → 반 바퀴 회전 → 카페 앞 포즈가 담긴 10초 세로 영상",
      "네거티브 프롬프트로 플라스틱 피부·인형 얼굴·과한 보정·CG 느낌을 걷어낸 결과",
    ],
    steps: [
      "STEP 1 프롬프트를 제미나이에 붙여넣고 가방 사진 1장을 첨부해 상세설명을 먼저 받습니다. 사진으로 알 수 없는 소재·치수는 [추정]으로 표시됩니다.",
      "같은 대화에 STEP 2 프롬프트(Positive + Negative)를 붙여넣고 연출컷을 만듭니다. 얼굴이 AI처럼 보이거나 가방 색이 달라지면 2~3번 다시 돌려 가장 실제 사진 같은 컷을 고릅니다.",
      "STEP 3 프롬프트와 함께 고른 연출컷을 첨부해 10초 영상으로 변환합니다. 동작이 잘렸으면 '동작을 조금 더 천천히'를 한 줄 덧붙여 다시 돌립니다.",
      "완성된 영상은 .mp4로 저장해 릴스·쇼츠에 올리고, 상세페이지에는 영상의 한 프레임을 캡처해 대표 컷으로 씁니다.",
    ],
    limits: [
      "가방 단독 사진에는 크기 기준이 없어서, 모델이 가방을 생각보다 크거나 작게 멘 것처럼 그릴 때가 있습니다. 가방이 화면의 절반가량을 차지하는 사진이 비율을 가장 잘 지킵니다.",
      "가죽 결과 셔링 주름은 이미지 단계보다 영상 단계에서 뭉개지기 쉽습니다. 클로즈업 구간에서 가죽 결이 사라졌다면 그 영상은 다시 돌리는 편이 낫습니다.",
      "긴 스트랩·체인·버클처럼 가는 부자재는 영상에서 흔들리거나 끊겨 보일 수 있습니다. 원본과 달라 보이면 버리세요.",
      "영상은 한 번에 10초 안팎까지만 나옵니다. 더 길게 쓰려면 컷을 나눠 여러 번 생성한 뒤 이어 붙여야 합니다.",
      "얼굴은 컷마다 조금씩 달라집니다. STEP 2에서 고른 연출컷을 STEP 3에 꼭 첨부해야 같은 인물로 이어집니다.",
      "제미나이 무료 계정은 영상 생성 횟수가 이미지보다 훨씬 빡빡합니다. 상세설명과 연출컷을 확정한 뒤 영상을 마지막에 돌리세요.",
      "상세설명의 소재·치수는 사진만으로 알 수 없어 [추정]으로 표시됩니다. 판매 전에 실제 스펙으로 고쳐 주세요.",
      "배경 간판에 한글이 크게 들어가면 글자가 깨질 수 있습니다.",
    ],
    faq: [
      {
        q: "가방 사진이 아니라 착샷으로도 되나요?",
        a: "됩니다. 다만 STEP 2는 사진 속 가방을 기준으로 다시 그리기 때문에, 가방이 가장 크고 선명하게 보이는 사진을 쓰는 편이 결과가 좋습니다.",
      },
      {
        q: "AI티 안 나게 하는 장치가 뭔가요?",
        a: "STEP 2·3 프롬프트에 모공·잔털·잔머리·눈빛 수분감·미세한 비대칭 같은 실제 사람의 디테일을 넣고, 플라스틱 피부·인형 얼굴·과한 보정·CG 같은 AI 느낌은 네거티브 프롬프트로 빼 두었습니다.",
      },
      {
        q: "STEP 1만 쓰고 싶어요.",
        a: "됩니다. STEP 1은 그 자체로 상세설명 프롬프트라 사진 1장만으로 돌아갑니다. 설명이 필요 없으면 STEP 2부터 시작하세요.",
      },
      {
        q: "영상은 어떤 도구로 만드나요?",
        a: "제미나이 영상 생성 또는 Google Flow에서 만들 수 있습니다. 무료 계정은 영상 생성 횟수 제한이 이미지보다 빡빡하니, 연출컷을 먼저 확정하고 영상은 마지막에 돌리는 순서를 권합니다.",
      },
      {
        q: "가방 색이 원본과 다르게 나와요.",
        a: "STEP 2 프롬프트의 '가방의 색상·가죽 질감·주름을 원본 그대로' 문구를 강조하고, 어둡게 찍힌 사진보다 흰 배경에서 밝게 찍힌 사진을 쓰면 색 재현이 안정적입니다.",
      },
      {
        q: "만든 영상을 판매 페이지에 써도 되나요?",
        a: "생성물의 사용 범위는 제미나이·Google Flow 각 도구의 약관을 따릅니다. 판매에 쓰기 전에 한 번 확인해 주세요.",
      },
    ],
    file: "모아픽-가방-실사연출컷-숏츠영상-세트-프롬프트.txt",
    prompt: `[세트 구성 · 가방 사진 1장으로 3단계]
STEP 1. 가방 사진만 보고 상세설명 자동 작성 (한국어)
STEP 2. AI티 없는 실사 모델 연출컷 생성 (영문 Positive + Negative)
STEP 3. 연출컷 기반 10초 숏츠·릴스 영상 생성 (영문 Positive + Negative)

· 준비물: 가방 단독 사진 1장(흰 배경 정면 컷 권장). 각도·디테일 컷이 있으면 함께 첨부하세요.
· 세 단계 모두 같은 대화창에서 이어서 진행하세요. (가방 기준을 계속 기억하게 하려는 것)
· 사용 도구: 제미나이(이미지·영상 생성) 또는 Google Flow

────────────────────────────────────
[STEP 1 · 상세설명 자동 작성]
· 하는 일: 가방 사진 1장을 첨부하면 상세페이지에 바로 쓸 상세설명을 씁니다.
· 안내: 사진으로 확인할 수 없는 소재·치수는 지어내지 말고 [추정]으로 표시하게 해 두었습니다. 판매 전에 실제 스펙으로 고쳐 주세요.

You are a Korean fashion e-commerce copywriter. Look only at the attached bag photo and write a product detail-page description in Korean for a one-person women's clothing and accessories seller.

[Output structure]
1. Hook — one short Korean sentence (about 20 characters) that captures the bag's mood and key point.
2. Material & texture — describe only what is visible: leather grain, sheen, gathered/ruched folds, stitching. If the photo cannot confirm something (genuine vs. faux leather, lining, closure type), label it as [추정].
3. Color — the real color in the photo, in a common Korean color name (for example 버건디, 다크 브라운).
4. Shape & details — ruching/gathered detail, strap length and attachment, closure, approximate size compared with the hand or nearby objects, and what fits inside.
5. Styling — 2–3 outfit ideas by season.
6. Wear & care tips — how to carry it (shoulder, crossbody) and simple storage/care notes.
7. [추정] checklist — list every [추정] item again at the end so the seller can verify before publishing.

[Rules]
- Do not invent brand names, logos, measurements, or materials that are not visible in the photo.
- No exaggerated claims ("best", "100%", "must-have").
- Keep the tone plain and factual, like a real Korean shopping mall detail page.

────────────────────────────────────
[STEP 2 · AI티 없는 실사 모델 연출컷 생성]
· 하는 일: STEP 1과 같은 대화에서 가방 사진 1장을 기준으로, 모델이 가방을 메고 카페 거리를 걷는 9:16 세로 연출컷을 만듭니다.
· 안내: 아래 Positive 프롬프트를 붙여넣고, 같은 요청에 Negative 프롬프트를 함께 넣으세요. 네거티브 칸이 따로 있는 도구면 그 칸에, 없는 도구면 Positive 끝에 'Negative Prompt:'부터 그대로 이어 붙이면 됩니다.

Edit the attached bag photo into a candid editorial photograph, vertical 9:16 portrait ratio.

[Product fidelity]
Keep the bag exactly as it is in the photo: same color, same leather grain and gathered/ruched folds, same strap color and attachment, same shape and proportions. Do not restyle, resize, or add logos, buckles, or details that are not in the original photo.

[Scene & styling]
A realistic Korean woman in her late 20s is walking along a quiet Korean cafe street, carrying this exact bag on her shoulder. She wears an oversized cream knit sweater and beige wide-leg trousers, with minimal jewelry. She is captured mid-stride, looking slightly toward the camera with a subtle natural expression. Natural overcast daylight, glass storefronts, a sidewalk cafe table and a small signboard in the soft-focus background — no readable text in the background.

[Model — real photographed person, not an AI face]
A stunning female model, highly realistic and naturally beautiful, with an attractive model face, symmetrical facial harmony, high cheekbones, a softly defined jawline, and captivating eyes.
She has luminous glass skin, a radiant healthy complexion, ultra-detailed natural skin texture, visible pores, subtle skin translucency, and a soft hydrated glow.
Most importantly, make the model look like a real photographed person, not an AI-generated face. Add realistic human details such as natural skin pores, fine peach fuzz, slight natural asymmetry, subtle tonal variation, realistic eye moisture, believable catchlights, individual eyebrow hairs, soft flyaway hairs, and natural lip texture.
Her beauty should feel human and believable, not artificial or overly perfect. Avoid an overly generic AI-beauty look. Her face should feel distinctive, memorable, and naturally human.

[Camera & realism]
Shot on a full-frame camera with a 35mm lens at f/2.0, natural overcast light, muted colors, gentle film grain, candid ordinary moment, not an advertisement. The bag stays in sharp focus.

Negative Prompt:
cartoon, anime, illustration, CGI, 3D render, doll face, plastic skin, waxy skin, porcelain skin, over-smoothed skin, airbrushed skin, beauty filter, overly perfect face, generic AI beauty face, lifeless expression, fake pores, blurry details, low resolution, over-sharpened skin, unnatural symmetry, glassy eyes, clumpy lashes, heavy makeup, harsh eyeliner, unnatural skin tone, distorted facial features, extra fingers, malformed hands, artificial lighting, unrealistic texture

────────────────────────────────────
[STEP 3 · 10초 숏츠·릴스 영상 생성]
· 하는 일: STEP 2에서 고른 연출컷 1장을 10초 세로 영상으로 바꿉니다. 걷기 → 가방 클로즈업 → 반 바퀴 회전 → 카페 앞 포즈 순서입니다.
· 안내: 반드시 STEP 2에서 고른 연출컷을 첨부하세요. 얼굴과 가방이 컷마다 바뀌지 않게 하는 기준선 역할을 합니다. 네거티브는 영상 도구가 지원하면 함께 넣으세요.

Animate the attached photo into a 10-second vertical 9:16 Reels/Shorts video. Keep the same woman, the same face, the same outfit, the same bag, and the same cafe street.

[0–3s] Handheld medium shot: she walks toward the camera along the cafe sidewalk, shoulders relaxed, the bag swinging gently at her side. Her hair moves slightly in a light breeze.
[3–6s] The camera tilts down into a close-up of the bag: leather grain, gathered folds and the strap stay identical to the reference photo, while she lightly touches the strap.
[6–8s] She stops in front of the cafe and turns half a circle, showing the bag from the side and back.
[8–10s] She stands by a small cafe table, resting one hand near the strap and looking softly at the camera with a subtle natural smile.

[Consistency]
- Face, hair and makeup must match the attached photo exactly. Do not change her identity between cuts.
- The bag must stay 100% identical to the attached photo: same color, same leather grain, same gathered folds, same strap length and attachment. No morphing, no extra hardware, no logo.
- Same cream knit sweater and beige wide-leg trousers throughout.

[Model — real photographed person, not an AI face]
A stunning female model, highly realistic and naturally beautiful, with an attractive model face, symmetrical facial harmony, high cheekbones, a softly defined jawline, and captivating eyes.
She has luminous glass skin, a radiant healthy complexion, ultra-detailed natural skin texture, visible pores, subtle skin translucency, and a soft hydrated glow.
Most importantly, make the model look like a real photographed person, not an AI-generated face. Add realistic human details such as natural skin pores, fine peach fuzz, slight natural asymmetry, subtle tonal variation, realistic eye moisture, believable catchlights, individual eyebrow hairs, soft flyaway hairs, and natural lip texture.
Her beauty should feel human and believable, not artificial or overly perfect. Avoid an overly generic AI-beauty look. Her face should feel distinctive, memorable, and naturally human.

[Camera & audio]
Natural handheld smartphone-style movement with realistic tempo — no slow motion, no artificial camera shake. Soft overcast daylight, muted colors, subtle film grain, candid ordinary moment, not an advertisement. Ambient quiet street sound only: distant cars, footsteps, a soft cafe murmur. No music, no voiceover, no text overlays, no captions.

Negative Prompt:
cartoon, anime, illustration, CGI, 3D render, doll face, plastic skin, waxy skin, porcelain skin, over-smoothed skin, airbrushed skin, beauty filter, overly perfect face, generic AI beauty face, lifeless expression, fake pores, blurry details, low resolution, over-sharpened skin, unnatural symmetry, glassy eyes, clumpy lashes, heavy makeup, harsh eyeliner, unnatural skin tone, distorted facial features, extra fingers, malformed hands, artificial lighting, unrealistic texture, morphing, warping, flicker, identity change, text, logo, watermark`,
  },
};

window.MOAPICK_ORDER = ["fabric-4cut", "ghost-mannequin", "flatlay-ootd", "lookbook-video", "bag-reel-set"];
