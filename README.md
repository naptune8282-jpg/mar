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
