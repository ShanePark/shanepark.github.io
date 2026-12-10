import type { ImageMetadata } from 'astro';
import { appById } from './apps';

// Lulu and dalbitLand reuse the artwork their own landing pages already ship.
import luluIcon from '../assets/lulu/app-icon.webp';
import luluGarden from '../assets/lulu/screen-garden.webp';
import luluCarousel from '../assets/lulu/screen-carousel.webp';
import dalbitIcon from '../assets/dalbitland/app-icon.webp';
import dalbitCover from '../assets/dalbitland/hero-day.webp';
import dalbitCoverDark from '../assets/dalbitland/hero.webp';
import dalbitLibraryEn from '../assets/dalbitland/screen-library-en.webp';
import dalbitLibraryKo from '../assets/dalbitland/screen-library-ko.webp';
import dalbitWordMatchEn from '../assets/dalbitland/screen-word-match-en.webp';
import dalbitWordMatchKo from '../assets/dalbitland/screen-word-match-ko.webp';

import dutyparkIcon from '../assets/projects/dutypark/icon.webp';
import dutyparkCalendarKo from '../assets/projects/dutypark/shot-calendar-ko.webp';
import dutyparkCalendarEn from '../assets/projects/dutypark/shot-calendar-en.webp';
import dutyparkHomeKo from '../assets/projects/dutypark/shot-home-ko.webp';
import dutyparkTeamKo from '../assets/projects/dutypark/shot-team-ko.webp';

import cuttingBoardIcon from '../assets/projects/cutting-board/icon.webp';
import cuttingBoardServices from '../assets/projects/cutting-board/shot-services.webp';
import cuttingBoardLaunch from '../assets/projects/cutting-board/shot-launch-profiles.webp';

import leetcoderIcon from '../assets/projects/leetcoder/icon.webp';
import leetcoderEditor from '../assets/projects/leetcoder/shot-editor-tests.webp';
import leetcoderReview from '../assets/projects/leetcoder/shot-ai-review.webp';
import leetcoderDiff from '../assets/projects/leetcoder/shot-ai-diff.webp';

import aigoIcon from '../assets/projects/aigo/icon.webp';
import aigoMobileHomeLight from '../assets/projects/aigo/shot-mobile-home-light.webp';
import aigoMobileHomeDark from '../assets/projects/aigo/shot-mobile-home-dark.webp';
import aigoMobileSearchLight from '../assets/projects/aigo/shot-mobile-search-light.webp';
import aigoMobileSearchDark from '../assets/projects/aigo/shot-mobile-search-dark.webp';
import aigoMobilePlaceLight from '../assets/projects/aigo/shot-mobile-place-detail-light.webp';
import aigoMobilePlaceDark from '../assets/projects/aigo/shot-mobile-place-detail-dark.webp';
import aigoDesktopSearchLight from '../assets/projects/aigo/shot-desktop-search-light.webp';
import aigoDesktopSearchDark from '../assets/projects/aigo/shot-desktop-search-dark.webp';

import baseballLiveIcon from '../assets/projects/baseball-live/icon.webp';
import baseballGamesLight from '../assets/projects/baseball-live/shot-games-light.webp';
import baseballGamesDark from '../assets/projects/baseball-live/shot-games-dark.webp';
import baseballScheduleLight from '../assets/projects/baseball-live/shot-schedule-light.webp';
import baseballScheduleDark from '../assets/projects/baseball-live/shot-schedule-dark.webp';

import coumageIcon from '../assets/projects/coumage/icon.webp';
import coumageUpload from '../assets/projects/coumage/shot-upload.webp';

import foodboxCalendarLight from '../assets/projects/foodbox/shot-calendar-light.webp';
import foodboxCalendarDark from '../assets/projects/foodbox/shot-calendar-dark.webp';
import foodboxMobileListLight from '../assets/projects/foodbox/shot-mobile-list-light.webp';
import foodboxMobileListDark from '../assets/projects/foodbox/shot-mobile-list-dark.webp';

import pshIcon from '../assets/projects/psh/icon.webp';
import pshTests from '../assets/projects/psh/shot-tests.webp';

import skinIcon from '../assets/projects/blogskin/icon.webp';
import skinDesktopHomeLight from '../assets/projects/blogskin/shot-desktop-home-light.webp';
import skinDesktopHomeDark from '../assets/projects/blogskin/shot-desktop-home-dark.webp';
import skinDesktopArticleLight from '../assets/projects/blogskin/shot-desktop-article-light.webp';
import skinDesktopArticleDark from '../assets/projects/blogskin/shot-desktop-article-dark.webp';
import skinMobileHomeLight from '../assets/projects/blogskin/shot-mobile-home-light.webp';
import skinMobileHomeDark from '../assets/projects/blogskin/shot-mobile-home-dark.webp';
import skinMobileArticleLight from '../assets/projects/blogskin/shot-mobile-article-light.webp';
import skinMobileArticleDark from '../assets/projects/blogskin/shot-mobile-article-dark.webp';

import snipchordIcon from '../assets/projects/snipchord/icon.webp';
import tableParserDemo from '../assets/projects/table-parser/shot-demo.webp';

export type Text = { en: string; ko: string };

export type Category = 'game' | 'life' | 'tool' | 'writing';

export type Shot = {
  src: ImageMetadata;
  alt: Text;
  kind: 'phone' | 'desktop';
  /** Language of the text inside the capture, if any. */
  lang?: 'en' | 'ko';
  /**
   * Added field: shots that are variants of one view (translations, or light/dark captures)
   * share a pair id, and only one of them is shown. Within a pair, pick the shot whose theme
   * matches the site theme and whose lang matches the reader's language; when no variant in the
   * pair differs on one of these, ignore it. Show unpaired shots to everyone.
   */
  pair?: string;
  /**
   * Added field: the color scheme the capture was taken in. Light and dark captures of the same
   * view share a pair id, so the UI can show the one that matches the site's current theme
   * (e.g. render both and hide one with the theme's CSS). Unset = theme-neutral.
   */
  theme?: 'light' | 'dark';
};

/** Groups shots into views: variants of one screen (same pair) stay together, in first-seen order. */
export const shotViews = (shots: Shot[]): Shot[][] => {
  const out: Shot[][] = [];
  const byPair = new Map<string, Shot[]>();
  for (const shot of shots) {
    if (shot.pair && byPair.has(shot.pair)) { byPair.get(shot.pair)!.push(shot); continue; }
    const view = [shot];
    if (shot.pair) byPair.set(shot.pair, view);
    out.push(view);
  }
  return out;
};

/**
 * Tags a variant with the language or theme it belongs to, only where its view differs on it,
 * so base.css shows the one matching the reader. Shots alone in their view always show.
 */
export const variantAttrs = (view: Shot[], shot: Shot) => {
  const varies = (key: 'lang' | 'theme') => new Set(view.map(v => v[key])).size > 1;
  return { 'data-l': varies('lang') ? shot.lang : undefined, 'data-t': varies('theme') ? shot.theme : undefined };
};

/** Light and dark captures of one view, as a pair of shots (light first). */
const themed = (
  pair: string,
  light: ImageMetadata,
  dark: ImageMetadata,
  shot: Omit<Shot, 'src' | 'pair' | 'theme'>,
): Shot[] => [
  { ...shot, src: light, pair, theme: 'light' },
  { ...shot, src: dark, pair, theme: 'dark' },
];

export type Project = {
  /** Slug → /projects/<id>.html, unless the project has its own landing page (links.page). */
  id: string;
  name: Text;
  /** ≤ ~60 characters per language. */
  tagline: Text;
  /** 2–3 sentences. */
  summary: Text;
  /**
   * Why it exists, in two short paragraphs: the problem or situation that prompted it and why it
   * is needed, then how it differs from what was already available. Every visible project has one.
   */
  why?: { reason: Text; difference: Text };
  /** 1–3 short points, each a real strength or design choice in plain words, not a feature list. */
  highlights: Text[];
  /** The first category is the primary one. */
  categories: Category[];
  featured?: boolean;
  status: 'live' | 'active' | 'maintained' | 'paused' | 'archived';
  stack: string[];
  platforms: string[];
  /** Square 512×512 artwork, already rounded with a transparent edge. null → render the monogram. */
  icon: ImageMetadata | null;
  /** Fallback mark when icon is null: one or two letters on a tile tinted with this hue (0–360). */
  monogram?: { letters: string; hue: number };
  /** Wide artwork per site theme, for featured cards. */
  cover?: { light: ImageMetadata; dark: ImageMetadata };
  /** In display order; the first shot (or the matching variant of its pair) is the hero. */
  shots: Shot[];
  links: { page?: string; live?: string; appStore?: string; github?: string; package?: string };
  /**
   * 'open' means the repository is publicly viewable, not that it is open source.
   * Only call it open source when `license` is set.
   */
  source: 'open' | 'private';
  /**
   * Added field: SPDX id of the repository's license, when it has one. A public repo without
   * a license (foodbox, leetcoder, md-images-converter, snipchord, table-parser) is all rights reserved,
   * so the UI should say "source on GitHub" rather than "open source" for it.
   */
  license?: string;
  /** Short caveat shown with the project, e.g. leetcoder's "unofficial personal tool". */
  note?: Text;
  /** true = a candidate awaiting the owner's decision; not rendered yet. */
  pending?: boolean;
};

export const categories: { id: Category | 'all'; name: Text }[] = [
  { id: 'all', name: { en: 'All', ko: '전체' } },
  { id: 'game', name: { en: 'Games', ko: '게임' } },
  { id: 'life', name: { en: 'Everyday', ko: '일상' } },
  { id: 'tool', name: { en: 'Dev tools', ko: '개발 도구' } },
  { id: 'writing', name: { en: 'Writing', ko: '글' } },
];

const lulu = appById('lulu');
const dalbitland = appById('dalbitland');

export const projects: Project[] = [
  {
    id: 'lulu',
    name: lulu.name,
    tagline: {
      en: 'A picture-only exploration game for young children',
      ko: '글자 없이 그림만으로 즐기는 유아용 탐험 게임',
    },
    summary: {
      en: 'A calm exploring game for children around three. Kids walk Lulu or one of her five friends through a garden, a park, a farm, a daycare and the Dalbit Land amusement park, finding small surprises in any order. There is nothing to read, nothing to fail and nothing to buy.',
      ko: '세 살 무렵 아이를 위한 차분한 탐험 게임이에요. 루루나 다섯 친구 중 한 명과 함께 정원, 공원, 농장, 어린이집, 놀이공원 달빛랜드를 돌아다니며 정해진 순서 없이 작은 놀라움을 발견해요. 읽을 글도, 실패도, 결제도 없어요.',
    },
    why: {
      reason: {
        en: 'Children around three can’t read yet and play with one finger. The aim was a game they can start, play and stop on their own, going only by pictures and motion.',
        ko: '세 살 무렵 아이는 글을 읽지 못하고 손가락 하나로 화면을 누르며 놀아요. 그 나이 아이가 그림과 움직임만 보고 스스로 시작하고 멈출 수 있는 게임을 목표로 했어요.',
      },
      difference: {
        en: 'It doesn’t use scores or timers to keep a child playing. Each play session has an end and doesn’t start again on its own.',
        ko: '점수나 제한 시간으로 아이를 계속 붙잡아 두지 않아요. 놀이에는 끝이 있고, 끝난 뒤 저절로 다시 시작하지 않아요.',
      },
    },
    highlights: [
      {
        en: 'Fully offline, with no ads, purchases, accounts or data collection',
        ko: '완전 오프라인, 광고·결제·계정·데이터 수집 없음',
      },
      {
        en: 'Kids who can’t read yet start, play and stop on their own, guided by pictures',
        ko: '글을 몰라도 그림만 보고 혼자 시작하고 멈출 수 있음',
      },
    ],
    categories: ['game'],
    status: 'live',
    stack: ['Godot'],
    platforms: ['iPhone', 'iPad'],
    icon: luluIcon,
    shots: [
      {
        src: luluGarden,
        alt: {
          en: 'Lulu walking along a garden path while friends hide behind flower bushes',
          ko: '꽃 덤불 뒤에 친구들이 숨어 있는 정원 길을 걷는 루루',
        },
        kind: 'phone',
      },
      {
        src: luluCarousel,
        alt: {
          en: 'Lulu waiting at the carousel gate in Dalbit Land',
          ko: '달빛랜드 회전목마 입구에 선 루루',
        },
        kind: 'phone',
      },
    ],
    links: { page: '/lulu/', appStore: lulu.appStoreUrl ?? undefined },
    source: 'private',
  },
  {
    id: 'dalbitland',
    name: dalbitland.name,
    tagline: {
      en: 'A collection of mini-games for toddlers',
      ko: '유아용 미니게임 모음',
    },
    summary: {
      en: 'Thirteen little games for toddlers aged two to three, set in a moonlit amusement park, from balloon popping and shape puzzles to coloring, racing and first words. Big pictures and big buttons mean no reading is needed, and every game plays offline in Korean or English.',
      ko: '두세 살 아이를 위한 13가지 놀이를 달빛 놀이공원에 담았어요. 풍선 터뜨리기와 모양 퍼즐부터 색칠, 자동차 경주, 첫 단어 익히기까지 이어져요. 큰 그림과 큰 버튼으로 글을 몰라도 놀 수 있고, 모든 놀이가 인터넷 없이 한국어와 영어로 동작해요.',
    },
    why: {
      reason: {
        en: 'An app handed to a two- or three-year-old should never lead to an ad or a purchase wherever the child taps, and it should work the same with no internet connection.',
        ko: '두세 살 아이에게 건네는 앱이라면 어디를 눌러도 광고나 결제로 이어지지 않고, 인터넷이 없어도 똑같이 동작해야 한다고 봤어요.',
      },
      difference: {
        en: 'Unlike free toddler apps that run on ads or paid unlocks, it has no ads, in-app purchases, accounts or tracking. It doesn’t analyze play, and it never asks for camera, microphone or photo access.',
        ko: '광고나 유료 결제로 운영되는 일반적인 무료 유아 앱과 달리 광고, 인앱 결제, 계정, 추적이 없어요. 사용 기록을 분석하지 않고 카메라, 마이크, 사진 권한도 요청하지 않아요.',
      },
    },
    highlights: [
      {
        en: 'Each game practices one skill, such as hand-eye coordination, memory or fine motor control',
        ko: '놀이마다 눈·손 협응, 기억력, 손끝 조절 같은 능력 하나를 연습',
      },
      {
        en: 'A word game that says each word aloud in Korean or English',
        ko: '한국어나 영어로 단어를 들려주는 단어 놀이',
      },
    ],
    categories: ['game'],
    status: 'live',
    stack: ['Swift', 'SwiftUI', 'SpriteKit'],
    platforms: ['iPhone', 'iPad'],
    icon: dalbitIcon,
    cover: { light: dalbitCover, dark: dalbitCoverDark },
    shots: [
      {
        src: dalbitLibraryEn,
        alt: { en: 'Game cards on the dalbitLand home screen', ko: '달빛랜드 첫 화면의 게임 카드' },
        kind: 'phone',
        lang: 'en',
        pair: 'library',
      },
      {
        src: dalbitLibraryKo,
        alt: { en: 'Game cards on the dalbitLand home screen', ko: '달빛랜드 첫 화면의 게임 카드' },
        kind: 'phone',
        lang: 'ko',
        pair: 'library',
      },
      {
        src: dalbitWordMatchEn,
        alt: {
          en: 'A word shown above three picture cards to choose from',
          ko: '단어 하나와 고를 수 있는 그림 카드 세 장',
        },
        kind: 'phone',
        lang: 'en',
        pair: 'word-match',
      },
      {
        src: dalbitWordMatchKo,
        alt: {
          en: 'A word shown above three picture cards to choose from',
          ko: '단어 하나와 고를 수 있는 그림 카드 세 장',
        },
        kind: 'phone',
        lang: 'ko',
        pair: 'word-match',
      },
    ],
    links: { page: '/dalbitland/', appStore: dalbitland.appStoreUrl ?? undefined },
    source: 'private',
  },
  {
    id: 'dutypark',
    name: { en: 'Dutypark', ko: 'Dutypark' },
    tagline: {
      en: 'A calendar for work shifts and plans, shareable with others',
      ko: '근무와 일정을 함께 관리하고 공유하는 캘린더',
    },
    summary: {
      en: 'Dutypark keeps work shifts and everyday plans in one color-coded monthly calendar, and lets you choose, for each event, how much friends, family and teams can see. It runs on the web and as an iPhone app on the App Store, and I have built and run it as a personal service since 2022.',
      ko: '근무표와 일상의 일정을 색으로 구분한 하나의 월간 캘린더에 담고, 일정마다 공개 범위를 정해 친구·가족·팀과 필요한 만큼만 나눠요. 웹과 App Store의 iPhone 앱으로 쓸 수 있고, 2022년부터 직접 만들고 운영해 온 개인 서비스예요.',
    },
    why: {
      reason: {
        en: 'My wife works shifts. She often forgot her shifts and found checking the roster a hassle, and I had to ask her every time I wanted to know when she was working. So I built this, and now the family uses it together.',
        ko: '아내가 교대 근무를 하는데 근무를 자주 잊었고, 근무표를 확인하는 것도 번거로웠어요. 저도 아내 근무를 알려면 매번 물어봐야 했어요. 그래서 만들었고, 지금은 가족들이 함께 써요.',
      },
      difference: {
        en: 'Instead of sending rosters around as photos or copying shifts into a general calendar one by one, shifts and plans sit in one place and show only to the people who need them. There is no feed or chat; it is only for checking schedules.',
        ko: '근무표를 사진으로 주고받거나 일반 캘린더에 하나씩 옮겨 적는 대신, 근무와 일정을 한곳에 두고 필요한 사람에게만 보여 줘요. 피드나 채팅은 없고 일정을 확인하는 데만 써요.',
      },
    },
    highlights: [
      {
        en: 'Family and friends’ shifts for today, right on the home screen',
        ko: '가족과 친구의 오늘 근무를 홈 화면에서 바로 확인',
      },
      {
        en: 'Teams import a supported Excel roster once and share it',
        ko: '팀은 지원되는 엑셀 근무표를 한 번에 올려 함께 사용',
      },
    ],
    categories: ['life'],
    featured: true,
    status: 'live',
    stack: ['Kotlin', 'Spring Boot', 'MySQL', 'Vue', 'SwiftUI', 'WidgetKit'],
    platforms: ['PWA', 'iPhone'],
    icon: dutyparkIcon,
    shots: [
      {
        src: dutyparkCalendarKo,
        alt: {
          en: 'A color-coded monthly calendar of shifts and schedules with a D-Day list',
          ko: '근무와 일정을 색으로 구분한 월간 캘린더와 디데이 목록',
        },
        kind: 'phone',
        lang: 'ko',
        pair: 'calendar',
      },
      {
        src: dutyparkCalendarEn,
        alt: {
          en: 'A color-coded monthly calendar of shifts and schedules with a D-Day list',
          ko: '근무와 일정을 색으로 구분한 월간 캘린더와 디데이 목록',
        },
        kind: 'phone',
        lang: 'en',
        pair: 'calendar',
      },
      {
        src: dutyparkHomeKo,
        alt: {
          en: 'Home screen with today’s shift, today’s schedule and friends’ shift cards',
          ko: '오늘의 근무와 일정, 친구들의 근무 카드가 보이는 홈 화면',
        },
        kind: 'phone',
        lang: 'ko',
      },
      {
        src: dutyparkTeamKo,
        alt: {
          en: 'A team duty calendar listing members by shift',
          ko: '근무별 팀원을 함께 보여 주는 팀 근무 캘린더',
        },
        kind: 'phone',
        lang: 'ko',
      },
    ],
    links: {
      page: 'https://dutypark.o-r.kr/',
      appStore: 'https://apps.apple.com/app/dutypark/id6801560782',
      github: 'https://github.com/ShanePark/dutypark',
    },
    source: 'open',
    license: 'MIT',
  },
  {
    id: 'cutting-board',
    name: { en: 'Cutting Board', ko: 'Cutting Board' },
    tagline: {
      en: 'A desktop app for managing local dev servers and containers',
      ko: '로컬 개발 서버와 컨테이너를 한곳에서 관리하는 데스크톱 앱',
    },
    summary: {
      en: 'Cutting Board finds the dev servers, databases and Docker containers running on your machine, groups them by project, and starts, stops or restarts saved launch profiles from one board. It runs only on your machine, with no account, cloud sync or telemetry.',
      ko: '내 컴퓨터에서 돌고 있는 개발 서버, DB, Docker 컨테이너를 찾아 프로젝트별로 묶고, 저장한 실행 프로필로 여러 작업을 한 번에 시작·중지·재시작해요. 내 컴퓨터에서만 동작하며 계정, 클라우드 동기화, 텔레메트리가 없어요.',
    },
    why: {
      reason: {
        en: 'Running several coding agents at once leaves processes behind where you can’t see them: a Vite server, a Spring Boot app, a Postgres container. ss -tlnp shows that a port is taken, but not which project it belongs to or whether it is still needed.',
        ko: '코딩 에이전트 여러 개를 동시에 돌리면 Vite 서버, Spring Boot 앱, Postgres 컨테이너 같은 프로세스가 눈에 띄지 않게 남아요. ss -tlnp로는 포트가 사용 중이라는 것만 보일 뿐, 어느 프로젝트 것인지, 아직 필요한지는 알 수 없었어요.',
      },
      difference: {
        en: 'It does what an IDE’s Services window does, starting and stopping a project’s tasks together, without opening an IDE. It also finds processes it didn’t start, so there is no hunting for the terminal that launched them.',
        ko: 'IDE의 서비스 창에서 하던 것처럼 프로젝트 단위로 띄우고 끄는 일을 IDE 없이 해요. 앱에서 띄우지 않은 프로세스도 찾아내므로, 처음 띄운 터미널을 찾아다닐 필요가 없어요.',
      },
    },
    highlights: [
      {
        en: 'Shows which project each running process and port belongs to',
        ko: '실행 중인 프로세스와 포트가 어느 프로젝트 것인지 바로 보임',
      },
      {
        en: 'A JSON control CLI, so scripts and LLM agents can drive the same tasks',
        ko: '스크립트와 LLM 에이전트도 같은 작업을 다룰 수 있는 JSON 제어 CLI',
      },
    ],
    categories: ['tool'],
    status: 'active',
    stack: ['Tauri', 'Rust'],
    platforms: ['macOS', 'Linux'],
    icon: cuttingBoardIcon,
    shots: [
      {
        src: cuttingBoardServices,
        alt: {
          en: 'Services tab grouping local Postgres, Redis and Mailpit cards with ports, uptime and memory',
          ko: '로컬 Postgres, Redis, Mailpit 카드를 포트·업타임·메모리와 함께 묶어 보여 주는 서비스 탭',
        },
        kind: 'desktop',
      },
      {
        src: cuttingBoardLaunch,
        alt: {
          en: 'Launch tab with a saved profile, a Spring API task on port 8080 and its console',
          ko: '저장한 실행 프로필과 8080 포트의 Spring API 작업, 작업 콘솔이 보이는 실행 탭',
        },
        kind: 'desktop',
      },
    ],
    links: { github: 'https://github.com/ShanePark/cuttingBoard' },
    source: 'open',
    license: 'MIT',
  },
  {
    id: 'leetcoder',
    name: { en: 'leetcoder', ko: 'leetcoder' },
    tagline: {
      en: 'An algorithm practice editor with AI code review',
      ko: '직접 풀고 AI에게 리뷰받는 알고리즘 풀이 에디터',
    },
    summary: {
      en: 'A Java-focused desktop editor for daily algorithm practice. It opens the day’s problem with a ready-to-run solution file, runs JUnit tests and commits from one window, and has an AI review your solution once you finish.',
      ko: '매일 알고리즘 문제를 푸는 흐름에 맞춘 Java 데스크톱 에디터예요. 오늘의 문제와 바로 실행할 수 있는 풀이 파일을 열고, JUnit 테스트와 커밋까지 한 창에서 끝내며, 다 푼 뒤에는 AI가 풀이를 리뷰해요.',
    },
    why: {
      reason: {
        en: 'Solving a LeetCode problem every day meant setting up a solution file and copying the examples into tests each time. I built it to take that work off my hands while still writing the solutions myself.',
        ko: '매일 LeetCode 문제를 풀면서 풀이 파일을 만들고 예제를 테스트로 옮기는 일이 매번 반복됐어요. 풀이는 직접 하면서 그 주변 일만 덜어 내려고 만들었어요.',
      },
      difference: {
        en: 'Unlike general AI coding tools, it doesn’t write code first; it only reviews once you are done, and proposes changes as a diff only when asked. You solve in a real editor with completion and refactoring, not a browser text box.',
        ko: '일반적인 AI 코딩 도구와 달리 코드를 먼저 써 주지 않고, 다 푼 뒤에 리뷰만 하며 수정은 요청할 때만 diff로 제안해요. 브라우저 입력창이 아니라 자동완성과 리팩터링이 되는 에디터에서 풀어요.',
      },
    },
    highlights: [
      {
        en: 'The problem’s examples and any failing input become JUnit tests in one step',
        ko: '문제 예제와 실패한 입력을 바로 JUnit 테스트로 만듦',
      },
      {
        en: 'AI reviews the finished solution and answers follow-up questions; it never solves for you',
        ko: 'AI는 다 푼 풀이를 리뷰하고 질문에 답할 뿐, 대신 풀지 않음',
      },
    ],
    categories: ['tool'],
    status: 'active',
    stack: ['Tauri', 'Rust', 'CodeMirror', 'Claude API', 'OpenAI API'],
    platforms: ['macOS', 'Linux'],
    icon: leetcoderIcon,
    shots: [
      {
        src: leetcoderEditor,
        alt: {
          en: 'Java solution and JUnit tests in the editor, with five passing tests',
          ko: '에디터 속 Java 풀이와 JUnit 테스트, 다섯 개 테스트 통과',
        },
        kind: 'desktop',
      },
      {
        src: leetcoderReview,
        alt: {
          en: 'AI review with a verdict, a missed case, complexity, a follow-up answer and a usage meter',
          ko: '판정, 놓친 케이스, 복잡도, 후속 답변과 사용량 표시가 담긴 AI 리뷰',
        },
        kind: 'desktop',
      },
      {
        src: leetcoderDiff,
        alt: {
          en: 'An AI-proposed change shown as a diff with Reject and Accept buttons',
          ko: 'Reject와 Accept 버튼이 있는 AI 수정 제안 diff',
        },
        kind: 'desktop',
      },
    ],
    links: { github: 'https://github.com/ShanePark/leetcoder' },
    source: 'open',
    note: {
      en: 'An unofficial personal tool, not affiliated with LeetCode.',
      ko: 'LeetCode와 관계없는 비공식 개인 도구예요.',
    },
  },
  {
    id: 'aigo',
    name: { en: 'AiGo', ko: 'AiGo' },
    tagline: {
      en: 'A search service for kid-friendly places',
      ko: '아이와 함께 갈 장소를 찾는 검색 서비스',
    },
    summary: {
      en: 'AiGo finds kid-friendly places across Korea using what parents check before heading out: stroller access, nursing rooms, changing tables, parking and indoor options. Each place is kept as a source-backed record that AI agents collect and update through an API.',
      ko: '유모차 동선, 수유실, 기저귀 교환대, 주차, 실내 여부처럼 부모가 외출 전에 실제로 확인하는 조건으로 전국의 아이 동반 장소를 찾는 웹 서비스예요. 장소마다 출처가 남는 기록으로 쌓이고, AI 에이전트가 API로 수집하고 보강해요.',
    },
    why: {
      reason: {
        en: 'The questions parents ask before going out are concrete: is it indoors, can a stroller get around, is there a nursing room. To answer them directly, those conditions are core fields of every place record.',
        ko: '부모가 외출 전에 묻는 건 실내인지, 유모차로 다닐 수 있는지, 수유실이 있는지 같은 구체적인 질문이에요. 이런 질문에 바로 답할 수 있도록 조건 자체를 장소 데이터의 기본 항목으로 두었어요.',
      },
      difference: {
        en: 'It is a place-information tool for families, not a travel marketplace or a review community. Amenities without evidence stay “unknown”, outside popularity doesn’t count toward scores, and every record keeps its sources and change history.',
        ko: '여행 예약 서비스나 리뷰 커뮤니티가 아니라 가족이 쓰는 장소 정보 도구예요. 근거가 부족한 편의시설은 ‘모름’으로 두고, 외부 인기도는 점수에 넣지 않으며, 모든 기록에 출처와 변경 이력을 남겨요.',
      },
    },
    highlights: [
      {
        en: 'Save a child profile and searches start from that child’s needs',
        ko: '아이 프로필을 저장해 두면 그 아이에 맞는 조건으로 바로 검색',
      },
      {
        en: 'Map-first browsing that narrows down from province maps',
        ko: '시·도 지도에서 시작해 지역을 좁혀 가는 지도 중심 탐색',
      },
    ],
    categories: ['life'],
    status: 'live',
    stack: ['Next.js', 'React', 'PostgreSQL', 'PostGIS', 'Leaflet'],
    platforms: ['Web'],
    icon: aigoIcon,
    shots: [
      ...themed('mobile-home', aigoMobileHomeLight, aigoMobileHomeDark, {
        alt: {
          en: 'Home screen with category chips, a province map of Korea and region cards to start from',
          ko: '카테고리 칩, 전국 시·도 지도, 지역 선택 카드가 보이는 홈 화면',
        },
        kind: 'phone',
        lang: 'ko',
      }),
      ...themed('mobile-search', aigoMobileSearchLight, aigoMobileSearchDark, {
        alt: {
          en: 'Seoul results: kid-friendly places pinned on the map above a list ranked by relevance',
          ko: '서울 검색 결과: 지도 위 아이 동반 장소 핀과 관련도순 장소 목록',
        },
        kind: 'phone',
        lang: 'ko',
      }),
      ...themed('mobile-place', aigoMobilePlaceLight, aigoMobilePlaceDark, {
        alt: {
          en: 'Seoul Children’s Grand Park page with recommended ages, facility tags and an official photo',
          ko: '추천 연령, 편의시설 태그, 공식 사진이 담긴 서울어린이대공원 장소 상세',
        },
        kind: 'phone',
        lang: 'ko',
      }),
      ...themed('desktop-search', aigoDesktopSearchLight, aigoDesktopSearchDark, {
        alt: {
          en: 'Desktop search with category and facility filters, a Seoul map and results scored for relevance and rating',
          ko: '카테고리·세부 조건 필터, 서울 지도, 관련도·평가 점수가 붙은 결과 목록이 보이는 데스크톱 검색 화면',
        },
        kind: 'desktop',
        lang: 'ko',
      }),
    ],
    links: { live: 'https://aigo.o-r.kr' },
    source: 'private',
  },
  {
    id: 'baseball-live',
    name: { en: 'Baseball Live', ko: 'Baseball Live' },
    tagline: {
      en: 'KBO scores, streams and fan boards in one place',
      ko: 'KBO 경기, 중계, 응원 게시판을 한 화면에서',
    },
    summary: {
      en: 'A mobile-first PWA for following a KBO game without juggling tabs. It pins your team’s game to the top of the day’s slate and opens the live broadcast or either team’s fan board in one tap.',
      ko: '야구를 보며 여러 탭을 오가지 않도록 만든 모바일 우선 PWA예요. 오늘의 KBO 경기 중 응원팀 경기를 맨 위에 고정하고, 중계 화면과 양 팀 응원 게시판을 한 번에 열어요.',
    },
    why: {
      reason: {
        en: 'Following a game on a phone meant finding the score, the Naver broadcast and each team’s fan gallery separately. I wanted one starting point for moving between them quickly during a game.',
        ko: '휴대폰으로 야구를 볼 때 점수, 네이버 중계, 양 팀 응원 갤러리를 각각 따로 찾아 들어가야 했어요. 경기 중에 이 사이를 빨리 오갈 수 있는 출발점이 필요했어요.',
      },
      difference: {
        en: 'It doesn’t replace the broadcast or the fan communities; it only shortens the trip between them. It doesn’t scrape posts or embed the stream, opens them in a new tab, and needs no login.',
        ko: '중계나 커뮤니티를 대신하지 않고 그 사이를 오가는 수고만 줄여요. 게시글을 긁어 오거나 중계를 앱 안에 넣지 않고 새 탭으로 열며, 로그인도 필요 없어요.',
      },
    },
    highlights: [
      {
        en: 'Pin your team and its game comes first',
        ko: '응원 팀을 정해 두면 그 팀 경기부터 보여 줌',
      },
      {
        en: 'Standings, schedule and starting pitchers on the same phone screen',
        ko: '순위, 일정, 선발 투수까지 휴대폰 한 화면에서 확인',
      },
    ],
    categories: ['life'],
    status: 'paused',
    stack: ['Next.js', 'React'],
    platforms: ['PWA'],
    icon: baseballLiveIcon,
    shots: [
      ...themed('games', baseballGamesLight, baseballGamesDark, {
        alt: {
          en: 'The day’s KBO games with the favorite team pinned on top, scores, starters, and broadcast and fan-board buttons',
          ko: '응원팀 경기를 맨 위에 고정한 오늘의 KBO 경기, 점수와 선발 투수, 중계·응원 게시판 버튼',
        },
        kind: 'phone',
        lang: 'ko',
      }),
      ...themed('schedule', baseballScheduleLight, baseballScheduleDark, {
        alt: {
          en: 'Monthly calendar of the team’s games with opponents, scores, wins and losses, and its record',
          ko: '상대 팀, 점수, 승패가 표시된 응원팀 월간 일정 달력과 시즌 전적',
        },
        kind: 'phone',
        lang: 'ko',
      }),
    ],
    links: {},
    source: 'private',
  },
  {
    id: 'coumage',
    name: { en: 'Coumage', ko: 'Coumage' },
    tagline: {
      en: 'An image library organized by tags',
      ko: '태그로 정리하고 찾는 이미지 보관함',
    },
    summary: {
      en: 'Coumage is a private, per-account image library. Photos land in staging tabs first, get exactly the tags they need, and are then registered to the library. From there, tag search, random picks and clean downloads make the right image quick to find and reuse.',
      ko: '계정마다 따로 쓰는 비공개 이미지 보관함이에요. 사진을 먼저 스테이징 탭에 올려 꼭 맞는 태그만 붙인 뒤 보관함에 등록해요. 이후 태그 검색, 랜덤 선택, 정리된 다운로드로 필요한 이미지를 빠르게 찾아 다시 써요.',
    },
    why: {
      reason: {
        en: 'Even photos uploaded together differ in where they can be reused. Unless each one gets exactly the right tags, later searches bring up images that don’t fit.',
        ko: '한 번에 올린 사진이라도 다시 쓸 수 있는 범위가 서로 달라요. 태그를 정확히 붙여 두지 않으면 나중에 검색할 때 맞지 않는 사진이 섞여 나와요.',
      },
      difference: {
        en: 'Unlike a public image host or a shared album, everything stays within one account and is never shared with other users. Images are organized by tags instead of folders, so one image can turn up for several different uses.',
        ko: '공개 이미지 호스팅이나 공유 앨범과 달리 계정 안에서만 보이고 다른 사용자와 나누지 않아요. 폴더 대신 태그로 정리해 한 사진을 여러 용도로 찾아 쓸 수 있어요.',
      },
    },
    highlights: [
      {
        en: 'Choosing candidate tags and applying them are separate steps, so batch tagging doesn’t muddy searches',
        ko: '후보 태그 고르기와 사진에 붙이기를 나눠 일괄 태깅이 검색을 흐리지 않음',
      },
      {
        en: 'Random picks favor images downloaded less often',
        ko: '랜덤 선택은 덜 내려받은 이미지를 먼저 고름',
      },
    ],
    categories: ['life'],
    status: 'maintained',
    stack: ['Spring Boot', 'Java', 'React', 'PostgreSQL'],
    platforms: ['Web'],
    icon: coumageIcon,
    shots: [
      {
        src: coumageUpload,
        alt: {
          en: 'Upload screen with an empty drop zone and the tag search panel, in dark mode',
          ko: '빈 업로드 영역과 태그 검색 패널이 보이는 다크 모드 업로드 화면',
        },
        kind: 'desktop',
        lang: 'ko',
      },
    ],
    links: {},
    source: 'private',
  },
  {
    id: 'foodbox',
    name: { en: 'Foodbox', ko: 'Foodbox' },
    tagline: {
      en: 'The office lunch menu, from wherever the vendor posts it',
      ko: '업체가 어디에 올리든 받아 오는 회사 점심 메뉴',
    },
    summary: {
      en: 'Foodbox collects the office lunchbox menu and serves it as a monthly calendar and a Slack message at 9 a.m. on weekdays. It began with OCR on the vendor’s menu image and has gained a new source or parser each time the vendor changed its site, its menu format or the vendor itself.',
      ko: '회사 점심 도시락 메뉴를 모아 월간 달력과 평일 오전 9시 슬랙 메시지로 전해요. 업체 식단표 이미지를 OCR로 읽는 데서 시작해, 업체가 사이트나 식단표 형식을 바꾸거나 업체 자체가 바뀔 때마다 새 수집 경로와 파서를 더해 왔어요.',
    },
    why: {
      reason: {
        en: 'People at lunch often asked what the unfamiliar dishes in the office lunchboxes were, and checking the vendor’s menu page every day was a chore, so I wanted the menu sent at the start of the workday. The menu didn’t stay in one place, though: the vendor’s site moved or stopped, the format changed, and at one point the vendor pointed people to its KakaoTalk profile picture for the menu.',
        ko: '회사 도시락에 낯선 메뉴가 많아 식사 중에 무슨 요리인지 묻는 일이 잦았고, 업체 식단표 페이지를 매일 찾아보기는 번거로워서 출근 시간에 메뉴가 오게 만들었어요. 그런데 식단표는 한곳에 머물지 않았어요. 업체 사이트가 옮겨 가거나 멈추고, 형식이 바뀌고, 한때는 카카오톡 프로필 사진으로 메뉴를 확인하라는 안내를 받기도 했어요.',
      },
      difference: {
        en: 'Instead of linking to the menu page or reposting the image, it stores each day’s dishes as data. Whether a menu came from the vendor’s PDF, an image read by OCR, a manual entry or the vendor’s KakaoTalk profile, the calendar and the Slack message work the same.',
        ko: '식단표 링크나 이미지를 그대로 공유하지 않고 날짜별 메뉴를 데이터로 저장해요. 메뉴가 업체 PDF, OCR로 읽은 이미지, 직접 입력, 업체 카카오톡 프로필 중 어디서 왔든 달력과 슬랙 메시지는 똑같이 동작해요.',
      },
    },
    highlights: [
      {
        en: 'Reads the vendor’s monthly PDF as text first and falls back to Clova OCR on the rendered page',
        ko: '업체 월간 PDF를 텍스트로 먼저 읽고, 안 되면 페이지를 이미지로 바꿔 Clova OCR로 읽음',
      },
      {
        en: 'When the vendor’s site went down, a separate tool took the original menu image from the profile data the PC KakaoTalk app had received',
        ko: '업체 사이트가 멈췄을 때는 PC 카카오톡이 받아 둔 업체 프로필 데이터에서 식단표 원본 이미지를 찾아 받는 별도 도구로 대응',
      },
      {
        en: 'If today’s menu is missing it fetches again on the spot, and an image upload or a one-day manual entry fills any remaining gap',
        ko: '오늘 메뉴가 없으면 그 자리에서 다시 가져오고, 남은 빈자리는 이미지 업로드나 하루 단위 직접 입력으로 채움',
      },
    ],
    categories: ['life'],
    status: 'live',
    stack: ['Go', 'Svelte', 'Clova OCR', 'Wine'],
    platforms: ['Web', 'Slack'],
    icon: null,
    monogram: { letters: 'Fb', hue: 11 },
    shots: [
      ...themed('calendar', foodboxCalendarLight, foodboxCalendarDark, {
        alt: {
          en: 'Monthly calendar listing each weekday’s lunch dishes, with today highlighted',
          ko: '평일마다 점심 메뉴가 적혀 있고 오늘 날짜가 강조된 월간 달력',
        },
        kind: 'desktop',
        lang: 'ko',
      }),
      ...themed('mobile-list', foodboxMobileListLight, foodboxMobileListDark, {
        alt: {
          en: 'Phone view listing the month’s lunch menus day by day',
          ko: '한 달 점심 메뉴를 날짜순으로 보여 주는 모바일 화면',
        },
        kind: 'phone',
        lang: 'ko',
      }),
    ],
    links: { live: 'https://foodbox.o-r.kr', github: 'https://github.com/ArgonetDevStudio/foodbox' },
    source: 'open',
  },
  {
    id: 'psh',
    name: { en: 'PSH', ko: 'PSH' },
    tagline: {
      en: 'A Java library for writing coding-test cases fast',
      ko: '알고리즘 풀이 테스트를 쉽게 만드는 Java 라이브러리',
    },
    summary: {
      en: 'PSH (Problem Solving Helper) takes the friction out of testing algorithm solutions in Java. It turns problem-style strings like [[1,2],[3]] into arrays and lists, and builds TreeNode and ListNode structures from level-order values. It never suggests solutions; it only makes checking them easy, and it is published on Maven Central.',
      ko: 'PSH(Problem Solving Helper)는 Java로 알고리즘 문제를 풀 때 테스트 작성을 쉽게 해 주는 라이브러리예요. [[1,2],[3]] 같은 문제 입력 문자열을 배열과 리스트로 바로 바꾸고, TreeNode와 ListNode를 레벨 순서 값만으로 만들어요. 풀이를 대신하지 않고 검증만 편하게 만드는 것이 목표이며, Maven Central에 배포되어 있어요.',
    },
    why: {
      reason: {
        en: 'Every tree or linked-list problem on LeetCode meant pasting TreeNode or ListNode in as an inner class, and tests against them were awkward to write. I built it for my own solutions and published it to Maven Central so any project can add it with one dependency.',
        ko: 'LeetCode에서 트리나 연결 리스트 문제를 풀 때마다 TreeNode, ListNode를 내부 클래스로 복사해 넣어야 했고 테스트 작성도 번거로웠어요. 제 풀이에 쓰려고 만들었고, 어느 프로젝트에서나 의존성 하나로 쓸 수 있게 Maven Central에 배포했어요.',
      },
      difference: {
        en: 'Instead of copying classes into each problem and building inputs by hand, you paste the input string from the problem straight into a test. With one dependency, every solutions project uses the same classes.',
        ko: '문제마다 클래스를 복사하고 입력값을 손으로 객체로 옮기는 대신, 문제에 적힌 입력 문자열을 그대로 테스트에 넣어요. 의존성 하나만 추가하면 어느 풀이 프로젝트에서나 같은 클래스를 써요.',
      },
    },
    highlights: [
      {
        en: 'TreeNode and ListNode come with equals and toString, so results compare and print directly',
        ko: 'TreeNode와 ListNode에 equals와 toString이 있어 결과를 바로 비교하고 출력',
      },
      {
        en: 'Published on Maven Central, so one dependency line adds it to any project',
        ko: 'Maven Central에 배포되어 의존성 한 줄로 어느 프로젝트에서나 사용',
      },
    ],
    categories: ['tool'],
    status: 'maintained',
    stack: ['Java', 'JUnit'],
    platforms: ['JVM'],
    icon: pshIcon,
    shots: [
      {
        src: pshTests,
        alt: {
          en: 'JUnit tests calling Ps.strArray and Ps.intArray, with the method list in autocomplete',
          ko: 'Ps.strArray와 Ps.intArray를 쓰는 JUnit 테스트와 자동완성 메서드 목록',
        },
        kind: 'desktop',
      },
    ],
    links: {
      github: 'https://github.com/ShanePark/psh',
      package: 'https://central.sonatype.com/artifact/io.github.shanepark/psh',
    },
    source: 'open',
    license: 'MIT',
  },
  {
    id: 'blogskin',
    name: { en: 'Blog skin', ko: '블로그 스킨' },
    tagline: {
      en: 'Source and dev setup for the blog’s Tistory skin',
      ko: '블로그 티스토리 스킨의 소스와 개발 환경',
    },
    summary: {
      en: 'The Tistory skin live on the blog, customized and rebuilt from an existing skin rather than designed from scratch, and now edited as source. A local preview shows the real skin filled with mock blog data, and a build produces the two files Tistory accepts.',
      ko: '블로그에 적용 중인 티스토리 스킨이에요. 처음부터 디자인하지 않고 기존 스킨을 바탕으로 고치고 다시 짰으며, 지금은 소스로 관리해요. 로컬 미리보기로 mock 블로그 데이터를 채운 실제 스킨을 확인하고, 빌드로 티스토리에 올릴 두 파일을 만들어요.',
    },
    why: {
      reason: {
        en: 'I started modifying a downloaded skin in 2021, and the changes kept piling up. Tistory’s web editor keeps no record of what changed or why, so since 2023 the source has lived in a repository.',
        ko: '2021년에 내려받은 스킨을 고쳐 쓰기 시작해 수정이 계속 쌓였어요. 티스토리 웹 편집기에는 무엇을 왜 바꿨는지 기록이 남지 않아, 2023년부터 저장소에서 소스를 관리하고 있어요.',
      },
      difference: {
        en: 'Unlike editing in the web editor, every change is tracked in Git and checked in a local preview and tests before upload. Preview-only code never ends up in the uploaded files.',
        ko: '웹 편집기에서 바로 고치는 방식과 달리 Git으로 변경을 추적하고, 올리기 전에 로컬 미리보기와 테스트로 먼저 확인해요. 미리보기용 코드는 업로드하는 파일에 섞이지 않아요.',
      },
    },
    highlights: [
      {
        en: 'Changes show up in the local preview as soon as a file is saved',
        ko: '파일을 저장하면 로컬 미리보기에 바로 반영',
      },
      {
        en: 'Light and dark themes, and a table of contents that fits the screen width',
        ko: '라이트·다크 테마와 화면 폭에 맞춘 목차',
      },
    ],
    categories: ['tool'],
    status: 'maintained',
    stack: ['Node.js', 'jsdom'],
    platforms: ['Web'],
    icon: skinIcon,
    // Captured from the local preview (mock data); the visitor card was hidden before capture.
    shots: [
      ...themed('desktop-home', skinDesktopHomeLight, skinDesktopHomeDark, {
        alt: {
          en: 'Local preview of the home list, rendered from the real skin with mock posts and categories',
          ko: '실제 스킨에 mock 글과 카테고리를 채워 렌더링한 홈 목록 로컬 미리보기',
        },
        kind: 'desktop',
        lang: 'ko',
      }),
      ...themed('desktop-article', skinDesktopArticleLight, skinDesktopArticleDark, {
        alt: {
          en: 'Article view in the local preview with headings, inline code, quotes and the contents button',
          ko: '제목, 인라인 코드, 인용문과 목차 버튼이 보이는 로컬 미리보기 글 화면',
        },
        kind: 'desktop',
        lang: 'ko',
      }),
      ...themed('mobile-home', skinMobileHomeLight, skinMobileHomeDark, {
        alt: {
          en: 'The home list on a phone, with the theme toggle in the header',
          ko: '헤더에 테마 토글이 있는 모바일 홈 목록',
        },
        kind: 'phone',
        lang: 'ko',
      }),
      ...themed('mobile-article', skinMobileArticleLight, skinMobileArticleDark, {
        alt: {
          en: 'An article on a phone, with the contents button for the drawer outline',
          ko: '목차 드로어를 여는 목차 버튼이 있는 모바일 글 화면',
        },
        kind: 'phone',
        lang: 'ko',
      }),
    ],
    links: { live: 'https://shanepark.tistory.com/' },
    // The skin's repository is private; the live link shows it running on the blog.
    source: 'private',
  },
  {
    id: 'snipchord',
    name: { en: 'SnipChord', ko: 'SnipChord' },
    tagline: {
      en: 'Keyboard-first screenshots for Linux that paste into Wine',
      ko: 'Wine 앱에도 바로 붙여 넣는 Linux 키보드 스크린샷 도구',
    },
    summary: {
      en: 'A small, keyboard-first screenshot tool for Linux X11 that puts captures on the clipboard as both PNG and BMP, so they paste into Windows apps running under Wine. Captures stay local; nothing is uploaded or analyzed.',
      ko: 'Linux X11용 키보드 중심 스크린샷 도구로, 캡처를 PNG와 BMP 두 형식으로 클립보드에 올려 Wine 위의 Windows 앱에도 붙여 넣을 수 있어요. 캡처는 내 컴퓨터에만 남고 업로드나 분석은 하지 않아요.',
    },
    why: {
      reason: {
        en: 'I built it to paste screenshots straight into Windows apps running under Wine. GNOME’s screenshot tool puts only PNG on the clipboard, and some of those apps can’t paste it as an image.',
        ko: 'Wine으로 실행한 Windows 앱에 스크린샷을 바로 붙여 넣으려고 만들었어요. GNOME 기본 스크린샷은 클립보드에 PNG만 올리는데, 일부 Windows 앱은 이를 이미지로 붙여 넣지 못해요.',
      },
      difference: {
        en: 'Alongside PNG it offers BMP, which Wine hands to Windows apps as the CF_DIB format they expect. A shortcut starts region selection immediately, without dimming the screen.',
        ko: 'PNG와 함께 BMP를 올리면 Wine이 이를 Windows 앱이 기대하는 CF_DIB 형식으로 넘겨줘요. 단축키를 누르면 화면을 어둡게 하지 않고 바로 영역 선택이 시작돼요.',
      },
    },
    highlights: [
      {
        en: 'Selects from a frozen view of the desktop, so open context menus can be captured',
        ko: '멈춘 화면에서 영역을 골라 열린 컨텍스트 메뉴까지 캡처',
      },
      {
        en: 'Captures a region, a window or the whole desktop straight to the clipboard or a PNG file',
        ko: '영역, 창, 전체 화면을 클립보드나 PNG 파일로 바로 캡처',
      },
    ],
    categories: ['tool'],
    status: 'active',
    stack: ['Rust', 'X11'],
    platforms: ['Linux'],
    icon: snipchordIcon,
    shots: [],
    links: { github: 'https://github.com/ShanePark/snipchord' },
    source: 'open',
  },

  // Candidates awaiting the owner's decision. Not rendered while pending.
  {
    id: 'markdown-blog',
    name: { en: 'markdownBlog', ko: 'markdownBlog' },
    tagline: {
      en: 'Markdown sources and comment threads for the blog',
      ko: '블로그 글의 마크다운 원본과 댓글을 담은 저장소',
    },
    summary: {
      en: 'A public archive of the Markdown sources behind the blog’s posts, organized by topic. Its GitHub Discussions back the blog’s Giscus comments, and a GitHub Actions workflow forwards new comments to Slack. The writing is licensed CC BY 4.0.',
      ko: '블로그 글의 마크다운 원본을 주제별로 보관하는 공개 저장소예요. GitHub Discussions가 블로그의 Giscus 댓글 저장소 역할을 하고, 새 댓글은 GitHub Actions 워크플로로 Slack에 알려요. 글은 CC BY 4.0으로 공개되어 있어요.',
    },
    highlights: [
      {
        en: 'Posts versioned as Markdown and organized by topic since 2021',
        ko: '2021년부터 글을 마크다운으로 버전 관리하고 주제별로 정리',
      },
      {
        en: 'GitHub Discussions as the Giscus comment backend, holding 105 comment threads',
        ko: 'GitHub Discussions를 Giscus 댓글 백엔드로 사용, 105개 댓글 스레드 보관',
      },
      {
        en: 'A GitHub Actions workflow that posts new comments to Slack',
        ko: '새 댓글을 Slack으로 알리는 GitHub Actions 워크플로',
      },
    ],
    categories: ['writing'],
    status: 'maintained',
    stack: ['Markdown', 'Giscus', 'GitHub Discussions', 'GitHub Actions'],
    platforms: ['GitHub'],
    icon: null,
    monogram: { letters: 'MD', hue: 210 },
    shots: [],
    links: { github: 'https://github.com/ShanePark/markdownBlog', live: 'https://shanepark.tistory.com/' },
    source: 'open',
    license: 'CC-BY-4.0',
    pending: true,
  },
  {
    id: 'md-images-converter',
    name: { en: 'md-images-converter', ko: 'md-images-converter' },
    tagline: {
      en: 'Shell scripts that WebP-ify images in Markdown posts',
      ko: '블로그 글 이미지를 WebP로 바꾸고 경로를 정리하는 스크립트',
    },
    summary: {
      en: 'Bash scripts for a Markdown blogging workflow. They convert every image in a post’s assets folder to WebP, renumber the files, and rewrite the image paths in the post to GitHub raw URLs ready for publishing. They run per post or in batch, on macOS and Linux alike.',
      ko: '마크다운 블로그 글쓰기를 위한 Bash 스크립트예요. 글의 assets 폴더 이미지를 WebP로 변환하고 번호 순으로 이름을 바꾼 뒤, 본문의 이미지 경로를 바로 게시할 수 있는 GitHub raw URL로 치환해요. 글 한 편 단위와 일괄 처리를 모두 지원하고, macOS와 Linux에서 똑같이 동작해요.',
    },
    highlights: [
      {
        en: 'Converts images, animated GIFs included, to WebP with cwebp and gif2webp',
        ko: 'cwebp와 gif2webp로 GIF 애니메이션까지 WebP로 변환',
      },
      {
        en: 'Renumbers images and continues the existing sequence',
        ko: '이미지를 번호 순으로 정리하고 기존 번호를 이어서 사용',
      },
      {
        en: 'Rewrites relative and local paths to GitHub raw URLs',
        ko: '상대·로컬 경로를 GitHub raw URL로 자동 치환',
      },
      {
        en: 'Smooths over BSD and GNU sed differences to behave the same on both OSes',
        ko: 'BSD sed와 GNU sed 차이를 흡수해 두 OS에서 동일하게 동작',
      },
    ],
    categories: ['tool'],
    status: 'maintained',
    stack: ['Bash', 'libwebp', 'sed'],
    platforms: ['macOS', 'Linux'],
    icon: null,
    monogram: { letters: 'MI', hue: 160 },
    shots: [],
    links: { github: 'https://github.com/ShanePark/md-images-converter' },
    source: 'open',
    pending: true,
  },
  {
    id: 'playddit',
    name: { en: 'playddit', ko: 'playddit' },
    tagline: {
      en: 'A social network for a developer training cohort',
      ko: '개발자 교육 과정 수강생을 위한 소셜 미디어',
    },
    summary: {
      en: 'A social media service built as a four-person team project during a developer training course, with me as project lead. It was deployed to its own domain and wrapped up with a recorded demo and a final presentation. The server has since been shut down and the repository archived.',
      ko: '개발자 교육 과정의 4인 팀 프로젝트로 만든 수강생용 소셜 미디어 서비스로, 프로젝트 리더(PL)를 맡았어요. 자체 도메인으로 배포했고, 시연 영상과 최종 발표로 마무리했어요. 지금은 서버를 내리고 저장소를 보관 처리했어요.',
    },
    highlights: [
      {
        en: 'Led a four-person team and wrote most of the roughly 770 commits',
        ko: '4인 팀을 이끌며 약 770개 커밋 중 대부분을 직접 작성',
      },
      {
        en: 'Deployed to its own domain, with a recorded demo and final presentation',
        ko: '자체 도메인 배포, 시연 영상과 최종 발표 진행',
      },
      {
        en: 'A retrospective post on the blog looks back on the project',
        ko: '블로그 회고 글로 프로젝트를 돌아봄',
      },
    ],
    categories: ['life'],
    status: 'archived',
    stack: ['Java', 'JavaScript', 'PL/SQL', 'HTML', 'CSS'],
    platforms: ['Web'],
    icon: null,
    monogram: { letters: 'Pd', hue: 340 },
    shots: [],
    links: { github: 'https://github.com/ShanePark/playddit' },
    source: 'open',
    license: 'MIT',
    pending: true,
  },
  {
    id: 'table-parser',
    name: { en: 'Table Parser', ko: 'Table Parser' },
    tagline: {
      en: 'HTML tables to Excel, merged cells and all',
      ko: '병합된 셀까지 그대로, HTML 표를 엑셀로',
    },
    summary: {
      en: 'A tool that converts HTML tables into Excel files and keeps colspan and rowspan intact, which is the problem it was built to solve. A Kotlin core and API sit behind a small demo page that previews the table and offers a ready-made curl sample.',
      ko: 'HTML 표를 엑셀 파일로 바꾸면서 colspan과 rowspan까지 그대로 살리는 도구예요. 병합된 셀을 제대로 옮기고 싶어서 시작했어요. Kotlin 코어와 API 위에 표 미리보기와 curl 예제를 보여 주는 데모 페이지를 얹었어요.',
    },
    highlights: [
      {
        en: 'Keeps merged cells from colspan and rowspan in the generated spreadsheet',
        ko: 'colspan·rowspan으로 병합된 셀을 엑셀에서도 그대로 유지',
      },
      {
        en: 'Split into a core library module and an API module',
        ko: '코어 라이브러리 모듈과 API 모듈로 분리한 구조',
      },
      {
        en: 'A demo page with sample tables, their HTML source and a copyable curl request',
        ko: '샘플 표와 HTML 소스, 복사할 수 있는 curl 요청을 담은 데모 페이지',
      },
    ],
    categories: ['tool'],
    status: 'paused',
    stack: ['Kotlin', 'Gradle', 'Svelte'],
    platforms: ['JVM', 'Web'],
    icon: null,
    monogram: { letters: 'TP', hue: 120 },
    shots: [
      {
        src: tableParserDemo,
        alt: {
          en: 'Demo page with a table of merged header cells, its HTML source and a curl sample',
          ko: '병합된 머리글 셀이 있는 표, HTML 소스, curl 예제가 보이는 데모 페이지',
        },
        kind: 'desktop',
      },
    ],
    links: { github: 'https://github.com/ShanePark/table-parser' },
    source: 'open',
    pending: true,
  },
];

/** Projects with a public link get their own page; the rest appear only in the home page's preview banner. */
export const hasPage = (p: Project) =>
  Boolean(p.links.page || p.links.live || p.links.appStore || p.links.github || p.links.package);

export const visibleProjects = projects.filter(p => !p.pending);

export const projectById = (id: string): Project | undefined => projects.find(p => p.id === id);
