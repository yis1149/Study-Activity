# **Study Activity 관리 사이트 구축 방안** 


## 1. Study Activity 관리 사이트 구성

1. **메뉴 구성**
    1. 학습 기록
        1. 한글책
            - 읽은책 목록
            - My 기록
        2. 영어책
            - 읽은책 목록
            - My 기록
        3. 집중듣기
            - 집중듣기 목록
            - My 기록
        4. 흘려듣기
            - 흘려듣기 목록
            - My 기록
        5. 학습할동
            - 학습활동 목록
            - My 기록

    2. 관리 메뉴
        1. 사용자 정보 관리
        2. 자녀 정보 관리
   

1. **데이터베이스**
   1. `USER_PROFILE`: USER_ID, 이름,  비밀번호, 자녀여부, 부모ID
   2. `BOOK_MASTER`: ISBN, 제목, 저자, 출판사, 표지URL, 도서레벨(AR), 시리즈명, 언어, 쪽수
   3. `READING_LOG`: 로그ID, USER_ID, ISBN, 완독일, 일기유형(독서/집중듣기/흘려듣기), 한영구분, 평점, 감상평, 읽기 시작 페이지, 일기 종료 페이지, 등록일자
   4. `STUDY_ACTIVITY`: 포트폴리오ID, USER_ID, 기록일, 과목/카테고리(영어영상, 수학/체험), 학습시간(분), 상세내용
   5. `CODE_INFO` : CODE_ID, CODE_NAME, CODE_SEQ, CODE_VAL1, CODE_VAL2, CODE_VAL3, USE_YN, 등록일자   


2. **입력 편의성 기능** 
   - 모바일 바코드 스캐너 스마트폰 카메라(`html5-qrcode` 라이브러리)로 책 뒷면 ISBN 바코드를 찍으면 예스24 API를 조회해 DB에 등록되도록 구현
   - 예스24 API는 아래 2. 예스24 API 활용 관련 참조 (예스24 API Key 발급 및 조회 테스트 완료)

   
3. **독서 기록**
   1. 자녀 프로필별 읽은 책 등록(검색 또는 ISBN 바코드 스캔)
   2. 완독일, 별점, 간단한 한줄평, 흘려듣기 등 기록, 시리즈 도서 일괄 등록 기능(권수가 많은 영어 원서/학습만화 입력 편의성 확보)
   3. 월별/연도별/레벨별 독서량 시각화 통계
   
4. **포트폴리오(학습/활동 로그)**
   1. 독서 외 영어 영상(DVD/유튜브) 시청 시간, 수학 연산/문제집 진도, 체험학습 등 학습 전반의 타임라인 기록
   2. 월말/분기별 진행글 형태로 누적 데이터 요약 리포트 생성



## 2. 개발 환경 구성

   [Cloudflare](https://dash.cloudflare.com/98530c1125ff6425df85f44bb076b336/home)
   [GitHub](https://github.com/)

1. **개발 환경 구성**
   1. 프론트엔드: Vue 3 (Vite) + Cloudflare Pages
   2. 백엔드 API: Cloudflare Pages Functions (프로젝트 내 /functions 폴더 기반 서버리스 라우팅)   
   
   3. 데이터베이스: Cloudflare D1 (SQLite 기반 서버리스 관계형 DB)   
      1. Wrangler CLI를 이용해 SQL 스크립트나 마이그레이션 파일로 테이블 생성.
         1. 마이그레이션 파일 생성 : npx wrangler d1 migrations create std_act create_activities_table
         2. 파일에 CREATE TABLE SQL 작성 : D:\workspace\antigrabityWorkspace\Study Activity\functions\migrations\0001_create_activities_table.sql
      2. SQL 파일 또는 명령어로 실행 : d1 execute 사용
         1. SQL 파일(.sql)로 실행 : npx wrangler d1 migrations apply std_act --remote
         2. 적용 후 테이블 목록 조회 (activities 테이블이 출력) : npx wrangler d1 execute std_act --remote --command "SELECT name FROM sqlite_master WHERE type='table';"



## 3. 예스24 API 활용 관련

    [예스24 개발자센터](https://developers.yes24.com/)

1. 예스24 API 이용시 준수사항
   - 출처 표기 : API 조회 결과 표현 페이지 출처 예스24 표기
   - 링크 연결 : 도서 상세 정보 또는 구매 영역 관련 페이지는 예스24 페이지로 연결
   - 데이터 이용 범위 : API를 통해 제공되는 데이터는 필요한 범위내에서 서비스 이용가능 데이터 
   - API Key 공동 사용 금지 : 발급 받은 API Key를 다른 서비스 및 다른 사용자와 같이 사용 금지
   

1. 예스24 API 개요
   1. 제공 API
      - Category API : 카테고리 목록, 베스트셀러, 신상품 조회   /v1/category
      - Goods API : 상품 검색, 상품 상세, 목차, 작가 정보 조회	/v1/goods
  
   1. Base URL : 모든 API 요청은 아래 Base URL을 사용합니다.
      - https://apis.yes24.com/v1

   1. Rate Limit
   
        | 등급 | 일일 요청 | 초당 요청(버스트) |
        | --- | --- | --- |
        | 기본키 | 20,000회 | 10회 |
        | 제휴키 | 100,000회 | 20회 |
        | 엔터프라이즈 | 500,000회 | 50회 |
     
        * 한도는 API Key 기준으로 적용되며, 일일 한도는 매일 자정에 초기화됩니다. 한도 초과 시 HTTP 429 Too Many Requests가 반환됩니다 — 상세는 [오류 코드 문서](https://developers.yes24.com/docs/error-codes#rate-limit)를, 내 사용량은 [API 이용 현황](https://developers.yes24.com/my/usage)을 확인.

   1. 응답 형식 : 모든 응답은 `Content-Type: application/json`으로 반환됩니다.
   
        ```
        json — 성공 응답    
        {
        "success": true,
        "message": "성공",
        "data": { ... },
        "errorCode": null
        }

        json — 오류 응답
        복사
        {
        "success": false,
        "message": "API Key가 없거나 유효하지 않습니다.",
        "data": null,
        "errorCode": "AUTH_001"
        }
        ```

   1. 페이징 정책 : 목록형 API는 page와 pageSize Query Parameter를 사용합니다.

        | 파라미터 | 기본값 | 설명 |
        | --- | --- | --- |
        | page | 1 | 조회할 페이지 번호 |
        | pageSize | 20 | 페이지당 결과 수, 최대 100 |


1. API Key 발급 테스트
   1. 예스24 API Key : yk_live_076fda60d62d46f93dd9b8cf39c53aeef349fcf312ca8543
   2. 첫 API 호출 : curl -X GET "https://apis.yes24.com/v1/goods/itemList?query=클린코드&page=1&pageSize=20" -H "X-Api-Key: yk_live_076fda60d62d46f93dd9b8cf39c53aeef349fcf312ca8543"
      

1. API 카탈로그 ([에스24 API 카탈로그](https://developers.yes24.com/docs/catalog))
   1. Category API : 예스24 카테고리 목록과 카테고리별 베스트셀러, 신상품, 주목할 신상품 목록을 조회.
        ```
        GET /v1/category/list                  카테고리 목록
        GET /v1/category/bestsellerRealtime    실시간 베스트셀러
        GET /v1/category/bestseller            종합 베스트셀러
        GET /v1/category/bestsellerDeal        특가 베스트셀러
        GET /v1/category/bestsellerSteady      스테디셀러
        GET /v1/category/bestsellerDaily       일별 베스트셀러
        GET /v1/category/bestsellerMonthly     월별 베스트셀러
        GET /v1/category/newproduct            신상품
        GET /v1/category/newproductAttention   주목할 신상품
        ``` 
      
   1. Goods API : 검색어, 상품번호, ISBN13을 기준으로 상품 목록, 상세 정보, 목차, 작가 기본 정보를 조회
        ```
        GET /v1/goods/itemList     상품 검색
        GET /v1/goods/itemDetail   상품 상세
        GET /v1/goods/content      상품 목차
        GET /v1/goods/author       작가 정보
        ```

   1. Excel 다운로드 : 카테고리 목록, 베스트셀러, 신상품 데이터를 Excel(.xlsx) 파일로 다운
        ```
        GET /v1/category/list/export                    카테고리 목록
        GET /v1/category/bestsellerRealtime/export      실시간 베스트셀러
        GET /v1/category/bestseller/export              종합 베스트셀러
        GET /v1/category/bestsellerDeal/export          특가 베스트셀러
        GET /v1/category/bestsellerSteady/export        스테디셀러
        GET /v1/category/bestsellerDaily/export         일별 베스트셀러
        GET /v1/category/bestsellerMonthly/export       월별 베스트셀러
        GET /v1/category/newproduct/export              신상품
        GET /v1/category/newproductAttention/export     주목할 신상품
        ```




