-- Migration number: 0001 	 2026-11-29T05:47:34.842Z
-- Cloudflare D1 (SQLite) Schema Migration

-- 1. 사용자 정보 (USER_PROFILE)
CREATE TABLE IF NOT EXISTS USER_PROFILE (
    USER_ID     TEXT PRIMARY KEY,                     -- 사용자 ID
    USER_NAME   TEXT NOT NULL,                        -- 이름
    PASSWORD    TEXT NOT NULL,                        -- 비밀번호 (해시값 또는 평문)
    IS_CHILD    TEXT DEFAULT 'N' CHECK (IS_CHILD IN ('Y', 'N')), -- 자녀여부 (Y/N)
    PARENT_ID   TEXT,                                 -- 부모 ID (자녀인 경우 부모 USER_ID)
    CREATED_AT  TEXT DEFAULT (DATETIME('now', 'localtime')), -- 등록일자
    UPDATED_AT  TEXT DEFAULT (DATETIME('now', 'localtime')), -- 수정일자
    FOREIGN KEY (PARENT_ID) REFERENCES USER_PROFILE (USER_ID) ON DELETE SET NULL
);

-- 2. 도서 마스터 (BOOK_MASTER)
CREATE TABLE IF NOT EXISTS BOOK_MASTER (
    ISBN         TEXT PRIMARY KEY,                    -- ISBN
    TITLE        TEXT NOT NULL,                       -- 제목
    AUTHOR       TEXT,                                -- 저자
    PUBLISHER    TEXT,                                -- 출판사
    COVER_URL    TEXT,                                -- 표지 URL
    AR_LEVEL     REAL,                                -- 도서레벨(AR)
    SERIES_NAME  TEXT,                                -- 시리즈명
    LANGUAGE     TEXT DEFAULT 'KO',                   -- 언어 (KO: 한글, EN: 영어 등)
    TOTAL_PAGES  INTEGER,                             -- 쪽수
    CREATED_AT   TEXT DEFAULT (DATETIME('now', 'localtime')), -- 등록일자
    UPDATED_AT   TEXT DEFAULT (DATETIME('now', 'localtime'))  -- 수정일자
);

-- 3. 독서/학습 로그 (READING_LOG)
CREATE TABLE IF NOT EXISTS READING_LOG (
    LOG_ID          INTEGER PRIMARY KEY AUTOINCREMENT, -- 로그 ID
    USER_ID         TEXT NOT NULL,                     -- 사용자 ID
    ISBN            TEXT,                              -- ISBN
    COMPLETED_DATE  TEXT,                              -- 완독일 (YYYY-MM-DD)
    LOG_TYPE        TEXT NOT NULL,                     -- 일기유형 (독서 / 집중듣기 / 흘려듣기 등)
    LANG_TYPE       TEXT DEFAULT 'KO',                 -- 한영구분 (KO: 한글, EN: 영어)
    RATING          REAL DEFAULT 0,                    -- 평점 (1.0 ~ 5.0)
    REVIEW          TEXT,                              -- 감상평
    START_PAGE      INTEGER,                           -- 읽기 시작 페이지
    END_PAGE        INTEGER,                           -- 읽기 종료 페이지
    CREATED_AT      TEXT DEFAULT (DATETIME('now', 'localtime')), -- 등록일자
    FOREIGN KEY (USER_ID) REFERENCES USER_PROFILE (USER_ID) ON DELETE CASCADE,
    FOREIGN KEY (ISBN) REFERENCES BOOK_MASTER (ISBN) ON DELETE SET NULL
);

-- 4. 학습 활동 (STUDY_ACTIVITY)
CREATE TABLE IF NOT EXISTS STUDY_ACTIVITY (
    ACTIVITY_ID    INTEGER PRIMARY KEY AUTOINCREMENT, -- 포트폴리오(활동) ID
    USER_ID        TEXT NOT NULL,                     -- 사용자 ID
    ACTIVITY_DATE  TEXT NOT NULL,                     -- 기록일 (YYYY-MM-DD)
    CATEGORY       TEXT NOT NULL,                     -- 과목/카테고리 (영어영상, 수학/체험 등)
    STUDY_TIME     INTEGER DEFAULT 0,                 -- 학습시간 (분 단위)
    CONTENT        TEXT,                              -- 상세내용
    CREATED_AT     TEXT DEFAULT (DATETIME('now', 'localtime')), -- 등록일자
    FOREIGN KEY (USER_ID) REFERENCES USER_PROFILE (USER_ID) ON DELETE CASCADE
);

-- 5. 공통 코드 정보 (CODE_INFO)
CREATE TABLE IF NOT EXISTS CODE_INFO (
    CODE_ID     TEXT NOT NULL,                        -- 코드 그룹 ID
    CODE_NAME   TEXT NOT NULL,                        -- 코드명
    CODE_SEQ    INTEGER DEFAULT 1,                    -- 정렬 순서
    CODE_VAL1   TEXT,                                 -- 코드값 1
    CODE_VAL2   TEXT,                                 -- 코드값 2
    CODE_VAL3   TEXT,                                 -- 코드값 3
    USE_YN      TEXT DEFAULT 'Y' CHECK (USE_YN IN ('Y', 'N')), -- 사용여부 (Y/N)
    CREATED_AT  TEXT DEFAULT (DATETIME('now', 'localtime')),   -- 등록일자
    PRIMARY KEY (CODE_ID, CODE_SEQ)
);

-- 인덱스 생성
CREATE INDEX IF NOT EXISTS IDX_USER_PROFILE_PARENT ON USER_PROFILE (PARENT_ID);
CREATE INDEX IF NOT EXISTS IDX_READING_LOG_USER ON READING_LOG (USER_ID);
CREATE INDEX IF NOT EXISTS IDX_READING_LOG_DATE ON READING_LOG (COMPLETED_DATE);
CREATE INDEX IF NOT EXISTS IDX_STUDY_ACTIVITY_USER ON STUDY_ACTIVITY (USER_ID);
CREATE INDEX IF NOT EXISTS IDX_STUDY_ACTIVITY_DATE ON STUDY_ACTIVITY (ACTIVITY_DATE);
CREATE INDEX IF NOT EXISTS IDX_CODE_INFO_ID ON CODE_INFO (CODE_ID);

-- 초기 기본 테스트 계정 데이터 등록
INSERT OR IGNORE INTO USER_PROFILE (USER_ID, USER_NAME, PASSWORD, IS_CHILD, PARENT_ID)
VALUES 
    ('admin', '관리자', 'admin123', 'N', NULL),
    ('parent1', '학부모', '1234', 'N', NULL),
    ('child1', '김아이', '1234', 'Y', 'parent1');
