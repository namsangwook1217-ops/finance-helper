---
name: report
description: 주식 정보를 분석하여 투자 조언을 포함한 자세한 보고서를 생성합니다.
---

# Report

주식 정보를 분석하여 투자 조언을 포함한 자세한 보고서를 생성합니다.

## When to use this skill

- 주식 정보를 분석할 때
- 매수, 매도 타이밍을 추천받고 싶을 때
- 투자 조언을 받고 싶을 때
- 투자 조언에 대한 자세한 이유를 알고 싶을 때

## How to use it

- 종목정보는 `종목.md` 파일을 참고합니다.
- 보고서는 날짜별로 json 파일로 저장합니다. (예: `report/YYYY-MM-DD.json`)
- report/images/YYYY-MM-DD/에 캡쳐한 이미지가 있다면 분석에 참고하여 보고서를 생성합니다.
- 이미지가 없다면 toss-capture 스킬을 사용하여 이미지를 캡쳐합니다.