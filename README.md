# 디자인 스킬 원본 보관

세 스킬의 원본을 딸린 파일까지 그대로 보관합니다. (2026-12-07 기준 각 저장소 기본 브랜치)

| 폴더 | 원본 | 커밋 | 범위 |
|---|---|---|---|
| `skills/emil-kowalski/` | https://github.com/emilkowalski/skill | `f2a50de` | 저장소 전체 (21개 스킬, 치트시트, 플러그인 설정) |
| `skills/impeccable/` | https://github.com/pbakaus/impeccable | `d94baf8` | Claude Code 플러그인 폴더(`plugin/`) 전체 + LICENSE, NOTICE |
| `skills/taste-skill/` | https://github.com/Leonxlnx/taste-skill | `952435f` | `skills/taste-skill/` 전체 (references, assets, scripts, library) + LICENSE |

라이선스는 각 폴더의 LICENSE 파일을 따릅니다.

## Claude Code에 설치해서 쓰기

보관본과 별개로, 업데이트까지 받으려면 마켓플레이스로 설치하세요.

```
/plugin marketplace add emilkowalski/skill
/plugin marketplace add pbakaus/impeccable
/plugin marketplace add Leonxlnx/taste-skill
```

그다음 `/plugin` 에서 각 플러그인을 설치합니다.

---

# 강아지 비서

`secretary/index.html` 은 퇴근 카운트다운, 할 일, 월급, 연차, 하루 기록을 챙겨 주는 한 파일짜리 웹앱입니다. 크롬이나 엣지로 파일을 열면 바로 쓸 수 있고, `작은 카드 띄우기`로 항상 위에 떠 있는 카드를 켤 수 있습니다. 파일로 열면 내용은 그 브라우저에만 저장됩니다.

## 윈도우 앱

`secretary/desktop/` 은 같은 화면을 바탕화면에 상주하는 강아지로 띄우는 일렉트론 앱입니다. 설치 파일은 저장소에 넣지 않습니다.

```
cd secretary/desktop
npm install
npm run build   # dist/PuppySecretary-Setup-1.0.0.exe
```

내용은 그 PC에만 저장되고, 앱은 인터넷 요청을 모두 막습니다.

# 내 비서

`my-secretary/` 는 주 단위 근무(40시간·32시간)에 맞춘 별도의 바탕화면 앱입니다. 출근 시간을 적으면 이번 주에 남은 근무 시간을 보여 주고, 캐릭터 그림은 앱 안에서 직접 넣습니다. 그림은 저장소에 넣지 않습니다.

```
cd my-secretary/desktop
npm install
npm run build   # dist/MySecretary-Setup-1.0.0.exe
```
