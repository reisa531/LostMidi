import type { ArchiveStatus } from "@/lib/api/types";
import type { Locale } from "./config";

export interface Messages {
  listSep: string;
  skipToMain: string;
  siteTagline: string;
  serviceUnavailableBanner: string;
  nav: {
    homeAriaSuffix: string;
    primaryAria: string;
    midis: string;
    people: string;
    recovery: string;
    articles: string;
    home: string;
    overview: string;
    map: string;
    about: string;
    changelog: string;
    privacy: string;
    search: string;
    searchAria: string;
    siteSearch: string;
    menu: string;
    openMenuAria: string;
    closeMenuAria: string;
    drawerTitle: string;
    catalogGroup: string;
    moreGroup: string;
    languageGroup: string;
    languageSwitcherAria: string;
  };
  footer: {
    catalogHeading: string;
    exploreHeading: string;
    aboutHeading: string;
    midis: string;
    people: string;
    recovery: string;
    articles: string;
    overview: string;
    map: string;
    search: string;
    sitemap: string;
    about: string;
    changelog: string;
    privacy: string;
    contact: string;
    adminWorkspace: string;
    citeLink: string;
    joinLink: string;
  };
  status: Record<ArchiveStatus, { label: string; description: string }>;
  roles: Record<string, string>;
  copyright: Record<string, string>;
  distribution: Record<string, string>;
  common: {
    home: string;
    breadcrumbsAria: string;
    dateUnknown: string;
    eraUnknown: string;
    eraApproxDate: (date: string) => string;
    eraApproxYear: (year: number | string) => string;
    authorPending: string;
    authorPendingShort: string;
    sourcePending: string;
    sourcePendingShort: string;
    unavailableEyebrow: string;
    unavailableTitle: string;
    unavailableDesc: string;
    backHome: string;
    emptyTitle: string;
    emptyDesc: string;
    invalidQueryTitle: string;
    invalidQueryDesc: string;
    resetFilters: string;
    firstPage: string;
    lastPage: string;
    prevPage: string;
    nextPage: string;
    pageNumberAria: (page: number) => string;
    paginationSummary: (total: string, page: number, pages: number) => string;
    pageOf: (page: number, pages: number) => string;
    dataNote: string;
    viewDetailsAria: (label: string, value: number) => string;
    archivePagination: string;
    searchPlaceholder: string;
    searchButton: string;
    clearInput: string;
    backToTop: string;
    close: string;
  };
  home: {
    metaTitle: (siteName: string) => string;
    metaDescWithStats: (base: string, entries: number, people: number, sources: number) => string;
    eyebrow: string;
    heading: string;
    lead: string;
    quickLinksAria: string;
    midiCatalogLink: string;
    peopleIndexLink: string;
    recoveryLink: string;
    mapLink: string;
    statsAria: string;
    statMidis: string;
    statPeople: string;
    statSources: string;
    statFiles: string;
    sayingAria: string;
    sayingBadge: string;
    recentHeading: string;
    browseAllLink: string;
    recentEmpty: string;
    dataUnavailable: string;
    bulletinHeading: string;
    bulletinEmpty: string;
    bulletinUnavailable: string;
    exploreTitle: string;
    exploreStats: (archived: string, verifying: string, lost: string) => string;
    exploreFallback: string;
    overviewLink: string;
    recoveryProgressLink: string;
    contributeLink: string;
    articlesHeading: string;
    allArticlesLink: string;
  };
  catalog: {
    metaTitle: string;
    metaDesc: string;
    eyebrow: string;
    title: string;
    description: string;
    currentScope: string;
    personIdLabel: (id: string) => string;
    sourceLabel: (source: string) => string;
    missingAuthor: string;
    missingSource: string;
    clearAllFilters: string;
    filterHeading: string;
    filterFormAria: string;
    keywordFilter: string;
    keywordPlaceholder: string;
    completenessFilter: string;
    allCompleteness: string;
    keywordChip: (q: string) => string;
    removeFilterAria: (label: string) => string;
    statusFilter: string;
    allStatuses: string;
    sortLabel: string;
    sortUpdated: string;
    sortTitle: string;
    applyFilters: string;
    resetSortStatus: string;
    filteredResults: string;
    allWorks: string;
    countAndSort: (total: string, byTitle: boolean) => string;
    tableCaption: string;
    tableCaptionDetail: (caption: string) => string;
    colWorkEra: string;
    colCredits: string;
    colSources: string;
    colStatus: string;
    colFiles: string;
    tableEmpty: string;
    fileCount: (n: number) => string;
    noFilesShort: string;
    noDownload: string;
    download: string;
    downloadFile: string;
    downloading: string;
    selectVersion: string;
    versionPickerAria: (title: string) => string;
    downloadAria: (title: string) => string;
    downloadFileAria: (filename: string) => string;
    downloadLoading: string;
    downloadSuccess: string;
    downloadFailed: string;
    downloadStaffFailed: string;
    downloadInvalid: string;
    downloadContact: string;
    downloadErrors: Record<number, string>;
    metricMidisNote: string;
    metricPeopleNote: string;
    metricSourcesNote: string;
    metricFilesLabel: string;
    metricFilesNote: string;
  };
  midiDetail: {
    fallbackMetaTitle: string;
    editMidi: string;
    estimatedTime: string;
    unknownShort: string;
    lastUpdated: string;
    tocAria: string;
    tocHeading: string;
    credits: string;
    contributors: string;
    sources: string;
    recovery: string;
    files: string;
    rights: string;
    cite: string;
    noDescription: string;
    contributorsIntro: string;
    noContributors: string;
    sourcesCount: (n: number) => string;
    attachmentsCount: (n: number) => string;
    firstLastSeen: (first: string, last: string) => string;
    firstSeen: (date: string) => string;
    lastSeen: (date: string) => string;
    checkedAt: (date: string) => string;
    credibilityLabel: (score: number) => string;
    viewSameSource: string;
    sourceTypes: Record<string, string>;
    originalUrl: string;
    waybackUrl: string;
    noSourceNotes: string;
    noSources: string;
    finderUnknown: string;
    evidenceNotes: string;
    notAddedYet: string;
    noRecovery: string;
    noFilesYet: string;
    filename: string;
    format: string;
    duration: string;
    midiTracks: string;
    verification: string;
    discoveredAt: string;
    sha256: string;
    redistributionProhibited: string;
    distributionUnconfirmed: string;
    copyrightStatus: string;
    distributionPermission: string;
    license: string;
    rightsHolder: string;
    unconfirmed: string;
    copyPermalink: string;
    permalinkCopied: string;
    permalinkCopyFailed: string;
    citeHint: (id: string) => string;
    loadingRelatedEntries: string;
    loadingRelatedArticles: string;
    relatedEntriesHeading: string;
    sameSource: (name: string) => string;
    sameAuthor: (name: string) => string;
    viewAll: string;
    usageTermsButton: string;
    usageTermsEyebrow: string;
    usageTermsAria: (author: string) => string;
  };
  people: {
    metaTitle: string;
    metaDesc: string;
    eyebrow: string;
    title: string;
    description: string;
    searchPlaceholder: string;
    searchAria: string;
    searchButton: string;
    clearSearch: string;
    matchHeading: (q: string) => string;
    indexHeading: string;
    totalCount: (total: string) => string;
    recordLabel: (id: string) => string;
    worksCount: (n: number) => string;
    aliasesLabel: string;
    aliasesEmpty: string;
    fallbackBio: string;
    viewProfile: string;
    relatedWorks: string;
    workGroups: string;
    emptyTitle: string;
    emptyDesc: string;
    paginationAria: string;
    detailFallbackMetaTitle: string;
    bioHeading: string;
    bioEmpty: string;
    aliasesHeading: string;
    aliasesEmptyDetail: string;
    timelineHeading: string;
    timeUnconfirmed: string;
    sourcesHeading: string;
    unnamedSource: string;
    viewSource: string;
    rightsHeading: string;
    externalWorksHeading: string;
    collaboratorsHeading: string;
    linksHeading: string;
    contactHeading: string;
    loadingWorks: string;
    profileRailTitle: string;
    bioTocAria: string;
    searchWorksLink: string;
    sourceMapLink: string;
    neighborsAria: string;
    facts: Record<string, string>;
    siteLabel: string;
    birthApprox: string;
    birthUnconfirmed: string;
    worksUnavailable: string;
    worksSourceCatalogLink: string;
    worksPersonCatalogLink: string;
    worksSourceNote: string;
    worksEmptyPage: string;
    worksEmptySource: string;
    worksEmptyCredits: string;
    worksPaginationAria: string;
  };
  recovery: {
    metaTitle: string;
    metaDesc: string;
    eyebrow: string;
    title: string;
    description: string;
    statsAria: string;
    noteTitle: string;
    noteBody: string;
    listHeading: string;
    matchedCount: (total: string) => string;
    tableCaption: string;
    paginationAria: string;
  };
  map: {
    metaTitle: string;
    metaDesc: string;
    eyebrow: string;
    title: string;
    description: string;
    modeAria: string;
    byAuthor: string;
    bySource: string;
    authorIndex: string;
    sourceIndex: string;
    groupsCount: (total: string) => string;
    groupStats: (entries: number, withFiles: number, downloadable: number) => string;
    filterGroupsPlaceholder: string;
    filterGroupsAria: string;
    filterGroupsMatch: (shown: number, total: number) => string;
    filterGroupsEmpty: string;
    searchWholeArchive: string;
    emptyGroupsTitle: string;
    emptyGroupsDesc: string;
    groupPaginationAria: string;
    statsNoteSummary: string;
    statsNoteBody: string;
    worksEyebrow: string;
    selectGroupHeading: string;
    clearSelection: string;
    groupMatched: (total: string) => string;
    groupTableCaption: string;
    groupWorksPaginationAria: string;
    promptTitle: string;
    promptDesc: string;
  };
  overview: {
    metaTitle: string;
    metaDesc: string;
    eyebrow: string;
    title: string;
    description: string;
    browseAllMidis: string;
    recoveryHeading: string;
    viewStatusDetails: string;
    recentHeading: string;
    recentSub: string;
    allArchives: string;
    recentEmpty: string;
    attentionHeading: string;
    attentionSub: string;
    continueRecovery: string;
    attentionEmpty: string;
    mapCalloutTitle: string;
    mapCalloutDesc: string;
    openMap: string;
  };
  search: {
    metaTitle: string;
    metaDesc: string;
    eyebrow: string;
    title: string;
    description: string;
    invalidTitle: string;
    invalidDesc: string;
    resetSearch: string;
    personNotFoundTitle: string;
    personNotFoundDesc: string;
    browsePeople: string;
    promptTitle: string;
    promptDesc: string;
    personFilterLabel: string;
    keywordLabel: (q: string) => string;
    clearPersonFilter: string;
    resultsFor: (q: string) => string;
    worksHeading: string;
    peopleHeading: string;
    worksPageOutOfRange: string;
    noMatchingWorks: string;
    backWorksFirst: string;
    worksPaginationAria: string;
    peoplePageOutOfRange: string;
    noMatchingPeople: string;
    backPeopleFirst: string;
    peoplePaginationAria: string;
  };
  articles: {
    metaTitle: string;
    metaDesc: string;
    eyebrow: string;
    title: string;
    description: string;
    emptyPage: string;
    emptyAll: string;
    paginationAria: string;
    fallbackMetaTitle: string;
    editArticle: string;
    updatedOn: (date: string) => string;
    tocAria: string;
    linkedMidis: string;
    linkedPeople: string;
    relatedHeading: string;
    relatedUnavailable: string;
    browseArticles: string;
    viewAllRelated: string;
    relatedPageTitle: string;
    relatedCountDesc: (total: number, kind: "midi" | "person") => string;
    relatedPageOutOfRange: string;
    relatedEmpty: string;
    relatedPaginationAria: string;
  };
  about: {
    metaTitle: string;
    metaDesc: string;
    eyebrow: string;
    title: string;
    navAria: string;
    navIntro: string;
    navRights: string;
    navCite: string;
    navJoin: string;
    navContact: string;
    introHeading: string;
    introP1: string;
    introP2: string;
    introP3Parts: [string, string, string, string, string, string, string];
    rightsHeading: string;
    rightsBody: string;
    reviewHeading: string;
    reviewP1Before: string;
    reviewP1Link: string;
    reviewP1After: string;
    reviewP2: string;
    citeHeading: string;
    citeP1Before: string;
    citeP1Link: string;
    citeP1After: string;
    citeExample: string;
    citeP2: string;
    joinTitle: string;
    joinLead: string;
    steps: readonly [string, string, string][];
    usefulLinksSummary: string;
    usefulLinksEmpty: string;
    contactTitle: string;
    roleOwner: string;
    roleAdmin: string;
  };
  privacy: {
    metaTitle: string;
    metaDesc: string;
    title: string;
    lead: string;
    storedHeading: string;
    storedSessionTitle: string;
    storedSessionBody: string;
    storedConsentTitle: string;
    storedConsentBody: string;
    storedLocaleTitle: string;
    storedLocaleBody: string;
    storedRegisterTitle: string;
    storedRegisterBody: string;
    optionalHeading: string;
    analyticsTitle: string;
    analyticsBody: string;
    videoTitle: string;
    videoBody: string;
    changeHeading: string;
    changeBody: string;
    contactLink: string;
  };
  changelog: {
    metaTitle: string;
    metaDesc: string;
    title: string;
    leadBefore: string;
    leadAfter: string;
    currentBadge: string;
    permalinkAria: (version: string) => string;
    originalNote?: string;
  };
  cookie: {
    settingsButton: string;
    bannerHeading: string;
    bannerBody: string;
    privacyLink: string;
    acceptAll: string;
    rejectAll: string;
    customize: string;
    dialogTitle: string;
    dialogIntro: string;
    necessaryTitle: string;
    necessaryAlways: string;
    necessaryDesc: string;
    analyticsTitle: string;
    analyticsDesc: string;
    videoTitle: string;
    videoDesc: string;
    save: string;
    cancel: string;
    saveError: string;
  };
  bilibili: {
    setPreference: string;
    watchOnBili: string;
    loadVideo: string;
    iframeTitle: string;
  };
  errorPage: {
    title: string;
    description: string;
    retry: string;
    browseMidis: string;
  };
  notFound: {
    title: string;
    description: string;
    backHome: string;
    searchArchive: string;
    browseMidis: string;
  };
}

const zh: Messages = {
  listSep: "、",
  skipToMain: "跳至正文",
  siteTagline: "早期网络 MIDI 数字档案与寻回记录",
  serviceUnavailableBanner: "档案服务暂时不可用。关于与联系信息仍可查看。",
  nav: {
    homeAriaSuffix: "首页",
    primaryAria: "主导航",
    midis: "MIDI 目录",
    people: "人物",
    recovery: "寻回记录",
    articles: "文章",
    home: "首页",
    overview: "档案总览",
    map: "关系图谱",
    about: "关于我们",
    changelog: "更新日志",
    privacy: "隐私与 Cookie",
    search: "搜索",
    searchAria: "搜索档案",
    siteSearch: "站内搜索",
    menu: "菜单",
    openMenuAria: "打开导航菜单",
    closeMenuAria: "关闭导航菜单",
    drawerTitle: "浏览档案",
    catalogGroup: "馆藏目录",
    moreGroup: "更多页面",
    languageGroup: "界面语言",
    languageSwitcherAria: "切换界面语言",
  },
  footer: {
    catalogHeading: "馆藏目录",
    exploreHeading: "探索与工具",
    aboutHeading: "关于与维护",
    midis: "MIDI 目录",
    people: "人物索引",
    recovery: "寻回记录",
    articles: "档案文章",
    overview: "档案总览",
    map: "关系图谱",
    search: "站内搜索",
    sitemap: "站点地图 (XML)",
    about: "关于本档案",
    changelog: "更新日志",
    privacy: "隐私与 Cookie",
    contact: "联系站长",
    adminWorkspace: "成员工作台 ↗",
    citeLink: "引用方式",
    joinLink: "参与线索核查",
  },
  status: {
    archived: { label: "已归档", description: "资料已核对并完成归档。" },
    verifying: { label: "验证中", description: "已定位线索或候选文件，正在核实。" },
    lost: { label: "待寻回", description: "已有名称或来源线索，仍在寻找。" },
  },
  roles: { composer: "作曲", arranger: "编曲", sequencer: "音序制作", contributor: "贡献者" },
  copyright: { unknown: "尚未确认", public_domain: "公有领域", licensed: "已许可", copyrighted: "受版权保护" },
  distribution: { unknown: "尚未确认", permission_granted: "已获授权", metadata_only: "仅公开资料", restricted: "限制分发" },
  common: {
    home: "首页",
    breadcrumbsAria: "面包屑",
    dateUnknown: "日期不详",
    eraUnknown: "年代不详",
    eraApproxDate: date => `约 ${date}`,
    eraApproxYear: year => `约 ${year} 年`,
    authorPending: "作者尚待考证",
    authorPendingShort: "署名待考",
    sourcePending: "来源待补",
    sourcePendingShort: "待补",
    unavailableEyebrow: "档案服务",
    unavailableTitle: "档案暂时无法读取",
    unavailableDesc: "请稍后刷新重试。",
    backHome: "返回首页",
    emptyTitle: "暂无档案",
    emptyDesc: "暂无符合条件的条目。",
    invalidQueryTitle: "筛选参数无效",
    invalidQueryDesc: "无法识别页码、筛选值或重复参数，未执行查询。请从默认列表重新选择。",
    resetFilters: "重置筛选",
    firstPage: "第一页",
    lastPage: "末页",
    prevPage: "← 上一页",
    nextPage: "下一页 →",
    pageNumberAria: page => `第 ${page} 页`,
    paginationSummary: (total, page, pages) => `共 ${total} 条 · 第 ${page} / ${pages} 页`,
    pageOf: (page, pages) => `第 ${page} / ${pages} 页`,
    dataNote: "“有文件”与“可下载”均按作品计数；“可下载”仅指符合分发权限，不代表存储或链接已验证可用。",
    viewDetailsAria: (label, value) => `${label} ${value}，查看详情`,
    archivePagination: "档案分页",
    searchPlaceholder: "搜索作品、人物或来源",
    searchButton: "搜索",
    clearInput: "清空输入",
    backToTop: "返回顶部",
    close: "关闭",
  },
  home: {
    metaTitle: siteName => `${siteName} · 早期网络 MIDI 数字档案`,
    metaDescWithStats: (base, entries, people, sources) => `${base}已收录 ${entries} 部作品、${people} 位人物与 ${sources} 个来源，逐条记录归档状态、文件留存与下载权限。`,
    eyebrow: "早期网络 MIDI 数字档案馆",
    heading: "寻回音乐档案",
    lead: "收录散落在旧网站、同人游戏、论坛附件与私人收藏里的早期 MIDI，逐条记录署名、来源与寻回经过。",
    quickLinksAria: "快捷入口",
    midiCatalogLink: "MIDI 目录 →",
    peopleIndexLink: "人物索引",
    recoveryLink: "寻回进度",
    mapLink: "关系图谱",
    statsAria: "馆藏统计",
    statMidis: "MIDI 档案",
    statPeople: "作者与人物",
    statSources: "历史来源",
    statFiles: "关联文件",
    sayingAria: "档案一言",
    sayingBadge: "一言",
    recentHeading: "近期修订",
    browseAllLink: "翻阅全部目录 →",
    recentEmpty: "暂未收录作品。",
    dataUnavailable: "馆藏数据暂时无法读取，请稍后刷新。",
    bulletinHeading: "公告栏",
    bulletinEmpty: "眼下还没有新公告。站内有变动时，会在这里通知。",
    bulletinUnavailable: "公告暂时无法读取。",
    exploreTitle: "探索与参与",
    exploreStats: (archived, verifying, lost) => `已归档 ${archived} 部 · 验证中 ${verifying} 部 · 待寻回 ${lost} 部。`,
    exploreFallback: "按作者、来源与寻回状态梳理散落的早期网络 MIDI。",
    overviewLink: "馆藏总览 →",
    recoveryProgressLink: "寻回进度 →",
    contributeLink: "提供线索 ↗",
    articlesHeading: "档案文章",
    allArticlesLink: "全部文章 →",
  },
  catalog: {
    metaTitle: "MIDI 档案目录",
    metaDesc: "浏览全部早期网络 MIDI 作品目录，按归档状态、作者、历史来源与更新时间筛选，查看文件留存与下载权限。",
    eyebrow: "CATALOG / MIDI",
    title: "MIDI 档案",
    description: "在同一目录浏览作品、署名与来源。按归档状态筛选，或从作者与来源分组继续查找。",
    currentScope: "当前范围：",
    personIdLabel: id => `人物 ID ${id}`,
    sourceLabel: source => `来源「${source}」`,
    missingAuthor: "未署名",
    missingSource: "来源待补",
    clearAllFilters: "清除所有筛选",
    filterHeading: "筛选目录",
    filterFormAria: "筛选档案",
    keywordFilter: "关键词",
    keywordPlaceholder: "作品名、slug 或线索…",
    completenessFilter: "资料完整度",
    allCompleteness: "不限",
    keywordChip: q => `关键词「${q}」`,
    removeFilterAria: label => `移除筛选：${label}`,
    statusFilter: "归档状态",
    allStatuses: "全部状态",
    sortLabel: "排序方式",
    sortUpdated: "最近更新",
    sortTitle: "作品名称",
    applyFilters: "应用筛选",
    resetSortStatus: "重置筛选",
    filteredResults: "筛选结果",
    allWorks: "全部作品",
    countAndSort: (total, byTitle) => `${total} 条档案 · 按${byTitle ? "作品名称" : "最近更新"}排序`,
    tableCaption: "MIDI 档案列表",
    tableCaptionDetail: caption => `${caption}：作品、署名、历史来源、归档状态及文件`,
    colWorkEra: "作品 / 年代",
    colCredits: "署名",
    colSources: "历史来源",
    colStatus: "归档状态",
    colFiles: "文件",
    tableEmpty: "此页暂无符合条件的条目。可调整筛选条件，或返回第一页。",
    fileCount: n => `${n} 个文件`,
    noFilesShort: "暂无文件",
    noDownload: "暂无下载",
    download: "下载",
    downloadFile: "下载文件",
    downloading: "正在下载…",
    selectVersion: "请选择文件版本。",
    versionPickerAria: title => `${title}的文件版本`,
    downloadAria: title => `下载：${title}`,
    downloadFileAria: filename => `下载文件：${filename}`,
    downloadLoading: "正在获取文件，请稍候。",
    downloadSuccess: "下载已开始，请查看浏览器下载列表。",
    downloadFailed: "下载失败，请检查网络后重试。",
    downloadStaffFailed: "未能取得已核验的文件，请确认登录状态后重试。",
    downloadInvalid: "下载服务返回无效文件，请稍后重试。",
    downloadContact: "联系我们申请获取",
    downloadErrors: {
      403: "此文件尚未确认公开分发，或档案限制分发、仅公开资料，暂不提供下载。请通过联系我们说明用途。",
      404: "档案或文件不存在，可能已移除，请刷新页面重试。",
      503: "下载服务暂不可用，请稍后重试。",
      504: "下载请求超时，请稍后重试。",
    },
    metricMidisNote: "已收录的作品",
    metricPeopleNote: "作者及参与者",
    metricSourcesNote: "登记的站点与出处",
    metricFilesLabel: "文件记录",
    metricFilesNote: "所有关联文件",
  },
  midiDetail: {
    fallbackMetaTitle: "档案详情",
    editMidi: "编辑 MIDI",
    estimatedTime: "推测时间：",
    unknownShort: "不详",
    lastUpdated: "最后修订：",
    tocAria: "本页目录",
    tocHeading: "本页目录",
    credits: "人物与署名",
    contributors: "档案贡献者",
    sources: "来源",
    recovery: "寻回记录",
    files: "文件信息",
    rights: "权利信息",
    cite: "引用本条目",
    noDescription: "尚无描述。",
    contributorsIntro: "提交或完善本条目的后台用户。",
    noContributors: "暂无可核实的用户贡献记录。",
    sourcesCount: n => `共 ${n} 条线索；点击条目查看详情。`,
    attachmentsCount: n => ` · ${n} 个附件`,
    firstLastSeen: (first, last) => `首次记录 ${first} · 最后记录 ${last}`,
    firstSeen: date => `首次记录 ${date}`,
    lastSeen: date => `最后记录 ${date}`,
    checkedAt: date => `核验于 ${date}`,
    credibilityLabel: score => `可信度 ${score}/5`,
    viewSameSource: "查看同源作品 →",
    sourceTypes: {
      "原站曲页": "原站曲页",
      "游戏发行来源": "游戏发行来源",
      archive: "历史归档",
      search_index: "检索索引",
      "视频网站": "视频网站",
      "视觉小说,视频网站": "视觉小说 / 视频",
      other: "其他线索",
    },
    originalUrl: "原始网址",
    waybackUrl: "历史快照",
    noSourceNotes: "暂无补充说明。",
    noSources: "尚未登记来源。",
    finderUnknown: "寻回人不详",
    evidenceNotes: "证据说明",
    notAddedYet: "尚未补充",
    noRecovery: "尚无寻回记录。",
    noFilesYet: "尚未收录文件，此档案目前仅存文字资料。",
    filename: "文件名",
    format: "格式",
    duration: "时长",
    midiTracks: "MIDI 轨数",
    verification: "核验结果",
    discoveredAt: "发现时间",
    sha256: "SHA-256 校验值",
    redistributionProhibited: "原作者禁止再分发，若需要请邮件联系管理员。",
    distributionUnconfirmed: "尚未确认公开分发授权，如需获取请邮件联系管理员。",
    copyrightStatus: "版权状态",
    distributionPermission: "分发许可",
    license: "许可证",
    rightsHolder: "权利人",
    unconfirmed: "尚未确认",
    copyPermalink: "复制永久链接",
    permalinkCopied: "已复制永久链接",
    permalinkCopyFailed: "无法自动复制，请手动复制链接地址。",
    citeHint: id => `引用时请注明作品标题、档案编号 #${id} 和访问日期。`,
    loadingRelatedEntries: "正在加载相关档案…",
    loadingRelatedArticles: "正在加载相关文章…",
    relatedEntriesHeading: "相关档案",
    sameSource: name => `同一来源 · ${name}`,
    sameAuthor: name => `同一作者 · ${name}`,
    viewAll: "查看全部 →",
    usageTermsButton: "使用条约",
    usageTermsEyebrow: "作者使用条约",
    usageTermsAria: author => `${author} 的使用条约`,
  },
  people: {
    metaTitle: "作者与参与者",
    metaDesc: "收录早期网络 MIDI 作曲者、编曲者与音序制作者，支持按历史昵称检索并追溯关联作品与个人站点。",
    eyebrow: "INDEX / PEOPLE",
    title: "作者与参与者",
    description: "收录作曲者、编曲者与音序制作者，可按历史昵称查找；相关作品数按作品去重。",
    searchPlaceholder: "搜索姓名或历史昵称…",
    searchAria: "搜索人物姓名或历史昵称",
    searchButton: "搜索人物",
    clearSearch: "清除搜索",
    matchHeading: q => `“${q}”的匹配结果`,
    indexHeading: "人物索引",
    totalCount: total => `共 ${total} 位`,
    recordLabel: id => `档案 #${id}`,
    worksCount: n => `${n} 部作品`,
    aliasesLabel: "历史昵称：",
    aliasesEmpty: "尚未登记",
    fallbackBio: "人物资料待补充，已知署名与相关作品保留在人物档案中。",
    viewProfile: "人物详情 →",
    relatedWorks: "相关作品",
    workGroups: "作品分组",
    emptyTitle: "此页暂无人物",
    emptyDesc: "录入人物资料后，将在此显示历史昵称与相关作品；也可返回第一页查看。",
    paginationAria: "人物分页",
    detailFallbackMetaTitle: "人物档案",
    bioHeading: "人物简介",
    bioEmpty: "人物生平尚待补充。",
    aliasesHeading: "历史昵称",
    aliasesEmptyDetail: "尚未登记昵称。",
    timelineHeading: "年表",
    timeUnconfirmed: "时间未确认",
    sourcesHeading: "出处",
    unnamedSource: "未命名来源",
    viewSource: "查看来源 ↗",
    rightsHeading: "权利说明",
    externalWorksHeading: "对外署名作品",
    collaboratorsHeading: "合作者",
    linksHeading: "相关链接",
    contactHeading: "联系方式",
    loadingWorks: "正在加载相关作品…",
    profileRailTitle: "人物资料",
    bioTocAria: "简介目录",
    searchWorksLink: "搜索相关作品 →",
    sourceMapLink: "来源图谱",
    neighborsAria: "相邻人物",
    facts: {
      country: "国家", activeTime: "活动时间", pronunciation: "读音", birthText: "出生信息",
      birthplace: "出生地", residence: "居住地", education: "学历", gender: "性别", roles: "身份 / 乐器 / 工具",
    },
    siteLabel: "站点",
    birthApprox: "推测",
    birthUnconfirmed: "未确认",
    worksUnavailable: "暂无法读取相关作品。",
    worksSourceCatalogLink: "查看该来源的 MIDI 目录",
    worksPersonCatalogLink: "按此人物筛选 MIDI 目录",
    worksSourceNote: "以下条目按寻访资料收录，作品署名见各条目。",
    worksEmptyPage: "此页暂无作品。",
    worksEmptySource: "该来源暂无收录记录。",
    worksEmptyCredits: "尚无作品署名记录。",
    worksPaginationAria: "相关作品分页",
  },
  recovery: {
    metaTitle: "寻回进度",
    metaDesc: "按已归档、验证中与待寻回三种状态追踪早期网络 MIDI 的寻回进度与整理明细。",
    eyebrow: "TRACKING / RECOVERY",
    title: "寻回进度",
    description: "按人工记录的归档状态，查看每份档案当前的寻回与整理情况。",
    statsAria: "全库归档状态统计",
    noteTitle: "状态不等于文件可用性",
    noteBody: "上方为全库统计，不随筛选变化。归档状态由维护者手动记录，与文件留存、访客下载权限各自独立：有文件未必已归档，已归档也不代表可下载。",
    listHeading: "状态明细",
    matchedCount: total => `${total} 条匹配档案`,
    tableCaption: "寻回状态明细",
    paginationAria: "寻回状态分页",
  },
  map: {
    metaTitle: "关系图谱 · 档案分组",
    metaDesc: "按作者或历史来源站点归拢早期网络 MIDI 作品，查看各组文件留存与下载权限分布。",
    eyebrow: "ATLAS / GROUPS",
    title: "关系图谱 · 档案分组",
    description: "按作者或来源归拢作品，查看各组的文件留存与下载权限。",
    modeAria: "分组方式",
    byAuthor: "按作者分组",
    bySource: "按历史来源",
    authorIndex: "人物索引",
    sourceIndex: "来源索引",
    groupsCount: total => `${total} 组`,
    groupStats: (entries, withFiles, downloadable) => `${entries} 部作品 · ${withFiles} 部有文件 · ${downloadable} 部可下载`,
    filterGroupsPlaceholder: "过滤本页分组…",
    filterGroupsAria: "按名称过滤当前页分组",
    filterGroupsMatch: (shown, total) => `本页匹配 ${shown} / ${total} 组`,
    filterGroupsEmpty: "当前页无匹配分组，可切换分页或全站搜索。",
    searchWholeArchive: "前往全站搜索 →",
    emptyGroupsTitle: "此页暂无分组",
    emptyGroupsDesc: "按已收录作品的署名与来源生成分组；未署名或缺少来源的作品单独归入待补组。",
    groupPaginationAria: "分组分页",
    statsNoteSummary: "统计口径",
    statsNoteBody: "组内按作品去重，同一作品可归属多个作者或来源；上方分组数不受作品筛选影响。",
    worksEyebrow: "分组 / 作品",
    selectGroupHeading: "选择一个分组",
    clearSelection: "取消分组选择",
    groupMatched: total => `本组匹配 ${total} 条档案`,
    groupTableCaption: "所选分组的作品",
    groupWorksPaginationAria: "分组内作品分页",
    promptTitle: "从左侧索引开始探索",
    promptDesc: "选择一位作者或一个历史来源站点，即可查看该组下的全部作品与文件留存情况。",
  },
  overview: {
    metaTitle: "档案总览",
    metaDesc: "汇总全库早期网络 MIDI 作品、人物、文件与来源统计，以及最近更新和待寻回条目。",
    eyebrow: "LEDGER / OVERVIEW",
    title: "档案总览",
    description: "从一首作品、一位作者或一个旧站点出发，追溯早期网络 MIDI 的来处。以下为档案当前记录。",
    browseAllMidis: "浏览全部 MIDI",
    recoveryHeading: "寻回进度",
    viewStatusDetails: "查看状态明细 →",
    recentHeading: "最近更新",
    recentSub: "按修改时间排列 · 最多 6 条",
    allArchives: "全部档案 →",
    recentEmpty: "暂未收录档案，第一份作品条目将从这里开始。",
    attentionHeading: "需要关注",
    attentionSub: "尚未标记为已归档 · 最多 6 条",
    continueRecovery: "继续寻回 →",
    attentionEmpty: "当前没有未归档条目。归档状态与文件留存分开记录。",
    mapCalloutTitle: "按人物与站点，连接散落的作品",
    mapCalloutDesc: "按作者或来源汇总条目，查看各组作品、文件留存与下载权限。",
    openMap: "打开关系图谱 →",
  },
  search: {
    metaTitle: "搜索档案",
    metaDesc: "按作品名称、slug、人物姓名、历史昵称或历史来源快速检索早期网络 MIDI 档案。",
    eyebrow: "SEARCH / ARCHIVE",
    title: "搜索档案",
    description: "按作品名称、slug、人物姓名、历史昵称或来源名称查找。",
    invalidTitle: "搜索条件无效",
    invalidDesc: "输入 1 到 200 字节的关键词，从第一页重新搜索。",
    resetSearch: "重置搜索",
    personNotFoundTitle: "人物不存在",
    personNotFoundDesc: "该人物档案可能已删除或链接有误。",
    browsePeople: "浏览人物",
    promptTitle: "输入关键词开始搜索",
    promptDesc: "支持作品名称、slug、人物姓名、历史昵称和历史来源。",
    personFilterLabel: "人物：",
    keywordLabel: q => `· 关键词：“${q}”`,
    clearPersonFilter: "清除人物筛选",
    resultsFor: q => `“${q}”的搜索结果`,
    worksHeading: "作品",
    peopleHeading: "人物",
    worksPageOutOfRange: "作品页码超出范围",
    noMatchingWorks: "没有匹配的作品",
    backWorksFirst: "返回作品第一页",
    worksPaginationAria: "作品搜索结果分页",
    peoplePageOutOfRange: "人物页码超出范围",
    noMatchingPeople: "没有匹配的人物",
    backPeopleFirst: "返回人物第一页",
    peoplePaginationAria: "人物搜索结果分页",
  },
  articles: {
    metaTitle: "档案文章",
    metaDesc: "围绕早期网络 MIDI 作品、作者生平、历史站点与寻回过程的深度考证文章与资料整理。",
    eyebrow: "RESEARCH / ARTICLES",
    title: "档案文章",
    description: "围绕 MIDI 作品、作者与来源的考证记录。",
    emptyPage: "本页没有文章。",
    emptyAll: "暂无已发布文章。",
    paginationAria: "文章分页",
    fallbackMetaTitle: "文章",
    editArticle: "编辑文章",
    updatedOn: date => `更新于 ${date}`,
    tocAria: "文章目录",
    linkedMidis: "关联 MIDI",
    linkedPeople: "关联人物",
    relatedHeading: "相关文章",
    relatedUnavailable: "相关文章暂无法加载。",
    browseArticles: "浏览文章目录",
    viewAllRelated: "查看全部相关文章 →",
    relatedPageTitle: "相关文章",
    relatedCountDesc: (total, kind) => `共 ${total} 篇与此${kind === "midi" ? " MIDI" : "人物"}关联的文章。`,
    relatedPageOutOfRange: "页码超出范围",
    relatedEmpty: "暂无相关文章",
    relatedPaginationAria: "相关文章分页",
  },
  about: {
    metaTitle: "关于我们",
    metaDesc: "收录早期网络 MIDI 作品、人物、来源与寻回记录，以档案卡片追溯旧网站、论坛、游戏包与私人收藏。",
    eyebrow: "ABOUT / ARCHIVE",
    title: "关于本档案",
    navAria: "关于档案馆",
    navIntro: "项目介绍",
    navRights: "权利说明",
    navCite: "引用方式",
    navJoin: "加入我们",
    navContact: "联系我们",
    introHeading: "项目介绍",
    introP1: "Lost MIDI Archive 收录早期网络 MIDI。我们从旧网站、论坛、游戏包与私人收藏查找作品，并记录署名、流传来源与寻回经过。",
    introP2: "作品资料列出署名、推测年代和归档状态。历史来源附原页、快照及核验情况。寻回记录写明发现者、时间和凭证。文件信息保留原文件名、SHA-256 校验值与下载状态。",
    introP3Parts: ["归档状态只有三种：", "待寻回", "表示目前只有线索，", "验证中", "表示资料正在核对，", "已归档", "表示资料已经过核对。推测年代记作“约”，缺失署名保留“尚待考证”，不以看似完整的说法替代未知。"],
    rightsHeading: "关于权利",
    rightsBody: "档案分别记录历史来源、版权状态和分发许可。文件能否下载或再分发，以对应许可和条目详情为准。如需暂不开放下载的文件，请联系管理员。",
    reviewHeading: "更正与审核",
    reviewP1Before: "维护者提交新增、修改和删除后，由管理员审核。遇到同一条目的编辑冲突，请重新打开条目并合并改动。界面文案由 Gemini 协助整理。站点功能变更见",
    reviewP1Link: "更新日志",
    reviewP1After: "。",
    reviewP2: "发现署名、年代、来源或授权记录有误，欢迎联系管理员。请附上可核对的材料，例如原始网址、网页快照、文件校验值或游戏包凭证。",
    citeHeading: "如何引用",
    citeP1Before: "从 ",
    citeP1Link: "MIDI 档案",
    citeP1After: " 打开作品，在「引用本条目」复制永久链接。即使作品网址改名，永久链接也会打开当前条目。",
    citeExample: "Lost MIDI Archive，〈作品标题〉，档案编号 #123，永久链接，访问于 YYYY-MM-DD。",
    citeP2: "引用条目不代表取得作品本身的使用许可；文件能否下载或再分发，以该条目的权利信息与对应许可为准。引用时建议一并注明所用来源条目，便于他人复核依据。",
    joinTitle: "从一条线索开始探索",
    joinLead: "旧收藏夹中的链接、论坛里的附件、游戏包中的曲目都可以成为线索。整理好手上的材料，再联系管理员。",
    steps: [
      ["01", "选一条线索", "从旧收藏夹、网页快照、文件名或熟悉旋律入手，记下原始网址与发现时间。"],
      ["02", "交叉核对", "检索不同年代的页面与存档，比对标题、署名、文件大小与音频内容；无法确认之处明确标注。"],
      ["03", "保存与分享", "保留原始文件、网址和截图，记录查找过程。上传前确认版权与公开分发许可。"],
    ],
    usefulLinksSummary: "常用网址",
    usefulLinksEmpty: "常用网址整理中。可先从个人历史收藏与可信网页存档查起。",
    contactTitle: "联系站点管理者",
    roleOwner: "站长",
    roleAdmin: "管理员",
  },
  privacy: {
    metaTitle: "Cookie 与隐私说明",
    metaDesc: "了解 LostMidi 的登录 Cookie、访问统计和外部视频，自行设置访问偏好。",
    title: "Cookie 与隐私说明",
    lead: "你可以只用必要功能浏览 LostMidi。访问统计和外部视频由你分别选择，随时可以撤回。",
    storedHeading: "本站保存什么",
    storedSessionTitle: "登录会话",
    storedSessionBody: "登录成功后，LostMidi 会设置 lostmidi_admin，供工作台识别你的身份。它只在工作台路径下发送，有效期为 8 小时，退出登录时清除。",
    storedConsentTitle: "访问偏好",
    storedConsentBody: "做出选择后，本站会用 lostmidi_consent 在此浏览器记住横幅版本、选择和时间，保留 180 天。更改设置会更新记录。到期、清除 Cookie 或本文所列用途发生变更后，本站会再次询问。",
    storedLocaleTitle: "界面语言",
    storedLocaleBody: "切换中文、日语或英语界面时，本站会用 lostmidi_locale 在浏览器保存你的语言偏好，保留 1 年，仅用于界面显示，不用于跨站追踪。",
    storedRegisterTitle: "注册与草稿",
    storedRegisterBody: "注册页会连接 Cloudflare Turnstile，核验注册请求。工作台的文字草稿暂存在当前浏览器标签页，供你继续编辑。",
    optionalHeading: "可选的外部服务",
    analyticsTitle: "Vercel 访问统计",
    analyticsBody: "开启后，本站会把页面访问事件发送给 Vercel，用于了解哪些页面有人访问。这项统计不使用统计 Cookie。",
    videoTitle: "哔哩哔哩播放器",
    videoBody: "开启后，仍需点击「载入 B 站视频」才会连接哔哩哔哩。对方会收到播放器请求，并可能按其自身政策读取或设置 Cookie。关闭偏好会移除本站页面中已载入的播放器。你也可以直接前往 B 站观看。",
    changeHeading: "更改选择或联系我们",
    changeBody: "页脚的「Cookie 设置」会显示你上次保存的选择。若对数据使用有疑问，可通过联系页找到站长。",
    contactLink: "联系站长 →",
  },
  changelog: {
    metaTitle: "更新日志",
    metaDesc: "Lost MIDI Archive 版本更新与功能改进记录。",
    title: "更新日志",
    leadBefore: "记录档案站每次改进。当前版本 ",
    leadAfter: "。",
    currentBadge: "当前版本",
    permalinkAria: version => `版本 ${version} 的永久链接`,
  },
  cookie: {
    settingsButton: "Cookie 设置",
    bannerHeading: "关于本站的 Cookie",
    bannerBody: "LostMidi 用必要 Cookie 维持登录、记住你的选择。Vercel 访问统计和哔哩哔哩播放器由你决定是否启用。你可以随时在页脚更改选择。",
    privacyLink: "Cookie 与隐私说明",
    acceptAll: "全部接受",
    rejectAll: "全部拒绝",
    customize: "自定义",
    dialogTitle: "Cookie 设置",
    dialogIntro: "选好后点「保存选择」。你也可以只用必要功能浏览档案。",
    necessaryTitle: "必要功能",
    necessaryAlways: "始终开启",
    necessaryDesc: "维持登录、保存语言与隐私偏好，并在注册时完成安全验证。",
    analyticsTitle: "访问统计",
    analyticsDesc: "允许 Vercel 统计页面访问量。这项统计不使用统计 Cookie。",
    videoTitle: "外部视频",
    videoDesc: "允许使用哔哩哔哩播放器。点击视频后，浏览器才会连接哔哩哔哩。",
    save: "保存选择",
    cancel: "取消",
    saveError: "浏览器未能保存偏好。可选功能仍然关闭。",
  },
  bilibili: {
    setPreference: "设置外部视频偏好",
    watchOnBili: "在 B 站观看 ↗",
    loadVideo: "▷ 载入 B 站视频",
    iframeTitle: "哔哩哔哩视频",
  },
  errorPage: {
    title: "页面暂时无法显示",
    description: "请稍后重试；若仍异常，可返回档案目录继续浏览。",
    retry: "重试",
    browseMidis: "浏览 MIDI 档案 →",
  },
  notFound: {
    title: "这条线索暂无对应页面",
    description: "地址有误、档案已移走，或内容尚未收录。可返回目录查找，或按标题、人物搜索。",
    backHome: "返回首页",
    searchArchive: "搜索档案",
    browseMidis: "浏览 MIDI 目录 →",
  },
};

const ja: Messages = {
  listSep: "・",
  skipToMain: "本文へスキップ",
  siteTagline: "初期ネット MIDI デジタルアーカイブと探索記録",
  serviceUnavailableBanner: "アーカイブサービスが一時的に利用できません。概要・連絡先は引き続き閲覧できます。",
  nav: {
    homeAriaSuffix: "ホーム",
    primaryAria: "メインナビゲーション",
    midis: "MIDI 目録",
    people: "人物",
    recovery: "探索記録",
    articles: "記事",
    home: "ホーム",
    overview: "アーカイブ概要",
    map: "関係マップ",
    about: "このアーカイブについて",
    changelog: "更新履歴",
    privacy: "プライバシーと Cookie",
    search: "検索",
    searchAria: "アーカイブを検索",
    siteSearch: "サイト内検索",
    menu: "メニュー",
    openMenuAria: "ナビゲーションメニューを開く",
    closeMenuAria: "ナビゲーションメニューを閉じる",
    drawerTitle: "アーカイブを閲覧",
    catalogGroup: "収蔵目録",
    moreGroup: "その他のページ",
    languageGroup: "表示言語",
    languageSwitcherAria: "表示言語を切り替え",
  },
  footer: {
    catalogHeading: "収蔵目録",
    exploreHeading: "探索とツール",
    aboutHeading: "案内と管理",
    midis: "MIDI 目録",
    people: "人物索引",
    recovery: "探索記録",
    articles: "アーカイブ記事",
    overview: "アーカイブ概要",
    map: "関係マップ",
    search: "サイト内検索",
    sitemap: "サイトマップ (XML)",
    about: "このアーカイブについて",
    changelog: "更新履歴",
    privacy: "プライバシーと Cookie",
    contact: "管理者に連絡",
    adminWorkspace: "メンバー管理画面 ↗",
    citeLink: "引用方法",
    joinLink: "調査に参加する",
  },
  status: {
    archived: { label: "アーカイブ済", description: "資料の照合・確認が完了した項目です。" },
    verifying: { label: "確認中", description: "手がかりや候補ファイルが見つかり、照合を進めています。" },
    lost: { label: "未発見", description: "曲名や出典の手がかりはありますが、引き続き探索中です。" },
  },
  roles: { composer: "作曲", arranger: "編曲", sequencer: "MIDI 打ち込み", contributor: "協力者" },
  copyright: { unknown: "未確認", public_domain: "パブリックドメイン", licensed: "許諾済", copyrighted: "著作権保護" },
  distribution: { unknown: "未確認", permission_granted: "配布許諾済", metadata_only: "書誌情報のみ公開", restricted: "配布制限あり" },
  common: {
    home: "ホーム",
    breadcrumbsAria: "パンくずリスト",
    dateUnknown: "日付不明",
    eraUnknown: "年代不明",
    eraApproxDate: date => `${date} 頃`,
    eraApproxYear: year => `${year} 年頃`,
    authorPending: "作者未確認",
    authorPendingShort: "作者未確認",
    sourcePending: "出典未登録",
    sourcePendingShort: "未登録",
    unavailableEyebrow: "ARCHIVE SERVICE",
    unavailableTitle: "アーカイブを読み込めません",
    unavailableDesc: "しばらくしてから再読み込みしてください。",
    backHome: "ホームに戻る",
    emptyTitle: "該当する項目がありません",
    emptyDesc: "条件に一致する記録が見つかりませんでした。",
    invalidQueryTitle: "絞り込みパラメータが無効です",
    invalidQueryDesc: "ページ番号・条件値・重複パラメータを解釈できなかったため検索を実行しませんでした。初期一覧から選び直してください。",
    resetFilters: "条件をリセット",
    firstPage: "最初のページ",
    lastPage: "最後のページ",
    prevPage: "← 前へ",
    nextPage: "次へ →",
    pageNumberAria: page => `${page} ページ目`,
    paginationSummary: (total, page, pages) => `全 ${total} 件 · ${page} / ${pages} ページ`,
    pageOf: (page, pages) => `${page} / ${pages} ページ`,
    dataNote: "「ファイルあり」「ダウンロード可」はいずれも作品単位の件数です。「ダウンロード可」は配布条件を満たすことを示し、リンクや保存先の稼働を保証するものではありません。",
    viewDetailsAria: (label, value) => `${label} ${value} 件の詳細を見る`,
    archivePagination: "目録ページ送り",
    searchPlaceholder: "作品名・人物・出典を検索",
    searchButton: "検索",
    clearInput: "入力をクリア",
    backToTop: "先頭へ戻る",
    close: "閉じる",
  },
  home: {
    metaTitle: siteName => `${siteName} · 初期ネット MIDI デジタルアーカイブ`,
    metaDescWithStats: (base, entries, people, sources) => `${base} 作品 ${entries} 件・人物 ${people} 名・出典 ${sources} 件を収録し、アーカイブ状況・ファイル保管・配布条件を記録しています。`,
    eyebrow: "初期ネット MIDI デジタルアーカイブ",
    heading: "失われた音楽の記録",
    lead: "旧個人サイト、同人ゲーム、掲示板の添付ファイル、個人コレクションに散逸した初期ネット MIDI を収集し、クレジット・出典・発掘の経緯を一つずつ記録します。",
    quickLinksAria: "クイックリンク",
    midiCatalogLink: "MIDI 目録 →",
    peopleIndexLink: "人物索引",
    recoveryLink: "探索の進捗",
    mapLink: "関係マップ",
    statsAria: "収蔵統計",
    statMidis: "MIDI 記録",
    statPeople: "作者・関係者",
    statSources: "歴史的出典",
    statFiles: "関連ファイル",
    sayingAria: "アーカイブの一言",
    sayingBadge: "一言",
    recentHeading: "最近の更新",
    browseAllLink: "全目録を見る →",
    recentEmpty: "まだ登録された作品がありません。",
    dataUnavailable: "収蔵データを一時的に取得できません。しばらくしてから更新してください。",
    bulletinHeading: "お知らせ",
    bulletinEmpty: "現在新しいお知らせはありません。サイトの更新時にここへ掲載します。",
    bulletinUnavailable: "お知らせを読み込めませんでした。",
    exploreTitle: "探索と参加",
    exploreStats: (archived, verifying, lost) => `アーカイブ済 ${archived} 件 · 確認中 ${verifying} 件 · 未発見 ${lost} 件。`,
    exploreFallback: "作者・出典・探索状況ごとに初期ネット MIDI の記録を整理しています。",
    overviewLink: "収蔵概要 →",
    recoveryProgressLink: "探索の進捗 →",
    contributeLink: "情報を提供する ↗",
    articlesHeading: "アーカイブ記事",
    allArticlesLink: "すべての記事 →",
  },
  catalog: {
    metaTitle: "MIDI アーカイブ目録",
    metaDesc: "初期ネット MIDI 作品の一覧を閲覧。アーカイブ状況・作者・出典・更新日時で絞り込み、ファイル有無と配布条件を確認できます。",
    eyebrow: "CATALOG / MIDI",
    title: "MIDI アーカイブ",
    description: "作品・クレジット・出典を一覧で閲覧できます。アーカイブ状況による絞り込みや、作者・出典グループからの探索に対応しています。",
    currentScope: "現在の絞り込み：",
    personIdLabel: id => `人物 ID ${id}`,
    sourceLabel: source => `出典「${source}」`,
    missingAuthor: "作者未登録",
    missingSource: "出典未登録",
    clearAllFilters: "すべての条件を解除",
    filterHeading: "目録を絞り込む",
    filterFormAria: "アーカイブを絞り込む",
    keywordFilter: "キーワード",
    keywordPlaceholder: "作品名・slug など…",
    completenessFilter: "登録状況",
    allCompleteness: "指定なし",
    keywordChip: q => `キーワード「${q}」`,
    removeFilterAria: label => `絞り込みを解除：${label}`,
    statusFilter: "アーカイブ状況",
    allStatuses: "すべて",
    sortLabel: "並び替え",
    sortUpdated: "更新が新しい順",
    sortTitle: "作品名順",
    applyFilters: "適用する",
    resetSortStatus: "条件をリセット",
    filteredResults: "絞り込み結果",
    allWorks: "すべての作品",
    countAndSort: (total, byTitle) => `${total} 件 · ${byTitle ? "作品名順" : "更新日順"}`,
    tableCaption: "MIDI アーカイブ一覧",
    tableCaptionDetail: caption => `${caption}：作品・クレジット・出典・状況・ファイル`,
    colWorkEra: "作品 / 年代",
    colCredits: "クレジット",
    colSources: "出典",
    colStatus: "状況",
    colFiles: "ファイル",
    tableEmpty: "このページに該当する項目はありません。条件を見直すか、最初のページへお戻りください。",
    fileCount: n => `ファイル ${n} 件`,
    noFilesShort: "ファイルなし",
    noDownload: "ダウンロード不可",
    download: "ダウンロード",
    downloadFile: "ファイルをダウンロード",
    downloading: "ダウンロード中…",
    selectVersion: "バージョンを選択してください。",
    versionPickerAria: title => `${title} のファイルバージョン`,
    downloadAria: title => `${title} をダウンロード`,
    downloadFileAria: filename => `${filename} をダウンロード`,
    downloadLoading: "ファイルを取得しています…",
    downloadSuccess: "ダウンロードを開始しました。ブラウザのダウンロード一覧をご確認ください。",
    downloadFailed: "ダウンロードに失敗しました。通信状況を確認して再度お試しください。",
    downloadStaffFailed: "確認済みファイルを取得できませんでした。ログイン状態を確認して再試行してください。",
    downloadInvalid: "ダウンロードサービスから無効な応答が返されました。",
    downloadContact: "入手について問い合わせる",
    downloadErrors: {
      403: "このファイルは公開配布が確認されていないか、配布制限・書誌情報のみ公開のためダウンロードできません。用途を添えてお問い合わせください。",
      404: "項目またはファイルが見つかりません。ページを再読み込みしてください。",
      503: "ダウンロードサービスが一時的に利用できません。",
      504: "ダウンロードがタイムアウトしました。時間をおいて再試行してください。",
    },
    metricMidisNote: "登録済みの作品",
    metricPeopleNote: "作者・関係者",
    metricSourcesNote: "記録されたサイトと出典",
    metricFilesLabel: "ファイル記録",
    metricFilesNote: "紐づけられた全ファイル",
  },
  midiDetail: {
    fallbackMetaTitle: "アーカイブ詳細",
    editMidi: "MIDI を編集",
    estimatedTime: "推定時期：",
    unknownShort: "不明",
    lastUpdated: "最終更新：",
    tocAria: "ページ目次",
    tocHeading: "ページ目次",
    credits: "人物・クレジット",
    contributors: "記録協力者",
    sources: "出典",
    recovery: "探索・発掘記録",
    files: "ファイル情報",
    rights: "権利情報",
    cite: "この項目を引用する",
    noDescription: "説明はまだありません。",
    contributorsIntro: "この項目の登録・更新を行ったメンバーです。",
    noContributors: "確認可能な更新履歴はまだありません。",
    sourcesCount: n => `手がかり ${n} 件。項目を開いて詳細を確認できます。`,
    attachmentsCount: n => ` · 添付 ${n} 件`,
    firstLastSeen: (first, last) => `初出確認 ${first} · 最終確認 ${last}`,
    firstSeen: date => `初出確認 ${date}`,
    lastSeen: date => `最終確認 ${date}`,
    checkedAt: date => `確認日 ${date}`,
    credibilityLabel: score => `信頼度 ${score}/5`,
    viewSameSource: "同じ出典の作品を見る →",
    sourceTypes: {
      "原站曲页": "旧公式サイト",
      "游戏发行来源": "ゲーム収録・配布元",
      archive: "ウェブアーカイブ",
      search_index: "検索・索引",
      "视频网站": "動画サイト",
      "视觉小说,视频网站": "ビジュアルノベル / 動画",
      other: "その他の手がかり",
    },
    originalUrl: "元 URL",
    waybackUrl: "ウェブアーカイブ",
    noSourceNotes: "補足メモはありません。",
    noSources: "出典はまだ登録されていません。",
    finderUnknown: "発見者不明",
    evidenceNotes: "根拠・メモ",
    notAddedYet: "未記載",
    noRecovery: "発掘記録はまだありません。",
    noFilesYet: "ファイルは未収蔵です。現在は書誌情報のみ記録しています。",
    filename: "ファイル名",
    format: "形式",
    duration: "再生時間",
    midiTracks: "MIDI トラック数",
    verification: "照合結果",
    discoveredAt: "確認日",
    sha256: "SHA-256 ハッシュ",
    redistributionProhibited: "原作者により再配布が禁止されています。必要な場合は管理者へメールでご連絡ください。",
    distributionUnconfirmed: "公開配布の許諾が未確認のためダウンロードできません。必要な場合は管理者へご連絡ください。",
    copyrightStatus: "著作権状態",
    distributionPermission: "配布許諾",
    license: "ライセンス",
    rightsHolder: "権利者",
    unconfirmed: "未確認",
    copyPermalink: "パーマリンクをコピー",
    permalinkCopied: "パーマリンクをコピーしました",
    permalinkCopyFailed: "自動コピーできませんでした。URL を手動でコピーしてください。",
    citeHint: id => `引用時は作品タイトル・アーカイブ番号 #${id}・閲覧日を併記してください。`,
    loadingRelatedEntries: "関連アーカイブを読み込み中…",
    loadingRelatedArticles: "関連記事を読み込み中…",
    relatedEntriesHeading: "関連アーカイブ",
    sameSource: name => `同じ出典 · ${name}`,
    sameAuthor: name => `同じ作者 · ${name}`,
    viewAll: "すべて見る →",
    usageTermsButton: "利用規約",
    usageTermsEyebrow: "作者の利用規約",
    usageTermsAria: author => `${author} の利用規約`,
  },
  people: {
    metaTitle: "作者・関係者",
    metaDesc: "初期ネット MIDI の作曲者・編曲者・MIDI 打ち込み担当者を収録。別名義での検索や関連作品・個人サイトの参照ができます。",
    eyebrow: "INDEX / PEOPLE",
    title: "作者・関係者",
    description: "作曲者・編曲者・MIDI 打ち込み担当者を収録。旧名義・別名義で検索でき、作品数は重複を除いて集計しています。",
    searchPlaceholder: "名前または旧名義で検索…",
    searchAria: "人物名または旧名義を検索",
    searchButton: "人物を検索",
    clearSearch: "検索をクリア",
    matchHeading: q => `「${q}」の検索結果`,
    indexHeading: "人物索引",
    totalCount: total => `全 ${total} 名`,
    recordLabel: id => `記録 #${id}`,
    worksCount: n => `作品 ${n} 件`,
    aliasesLabel: "別名義・旧名義：",
    aliasesEmpty: "未登録",
    fallbackBio: "人物プロフィールは準備中です。確認済みのクレジットと関連作品は詳細ページに掲載しています。",
    viewProfile: "詳細を見る →",
    relatedWorks: "関連作品",
    workGroups: "作品グループ",
    emptyTitle: "このページに人物はいません",
    emptyDesc: "人物資料が登録されると、ここに別名義や関連作品が表示されます。",
    paginationAria: "人物ページ送り",
    detailFallbackMetaTitle: "人物アーカイブ",
    bioHeading: "プロフィール",
    bioEmpty: "詳細な経歴はまだ記載されていません。",
    aliasesHeading: "別名義・旧名義",
    aliasesEmptyDetail: "登録された別名義はありません。",
    timelineHeading: "年表",
    timeUnconfirmed: "時期未確認",
    sourcesHeading: "出典",
    unnamedSource: "無題の出典",
    viewSource: "出典を見る ↗",
    rightsHeading: "利用規約・権利案内",
    externalWorksHeading: "外部クレジット作品",
    collaboratorsHeading: "共同制作者",
    linksHeading: "関連リンク",
    contactHeading: "連絡先",
    loadingWorks: "関連作品を読み込み中…",
    profileRailTitle: "人物データ",
    bioTocAria: "プロフィール目次",
    searchWorksLink: "関連作品を検索 →",
    sourceMapLink: "出典マップ",
    neighborsAria: "前後の人物",
    facts: {
      country: "国・地域", activeTime: "活動時期", pronunciation: "読み方", birthText: "生年月日等",
      birthplace: "出身地", residence: "居住地", education: "学歴", gender: "性別", roles: "役割・使用機材",
    },
    siteLabel: "サイト",
    birthApprox: "推定",
    birthUnconfirmed: "未確認",
    worksUnavailable: "関連作品を読み込めませんでした。",
    worksSourceCatalogLink: "この出典の MIDI 目録を見る",
    worksPersonCatalogLink: "この人物で MIDI 目録を絞り込む",
    worksSourceNote: "以下の項目は探索資料に基づいて紐づけられています。個別クレジットは各作品ページをご確認ください。",
    worksEmptyPage: "このページに作品はありません。",
    worksEmptySource: "この出典に紐づく記録はまだありません。",
    worksEmptyCredits: "クレジット登録済みの作品はまだありません。",
    worksPaginationAria: "関連作品ページ送り",
  },
  recovery: {
    metaTitle: "探索の進捗",
    metaDesc: "アーカイブ済・確認中・未発見の 3 区分で初期ネット MIDI の発掘進捗と明細を追跡できます。",
    eyebrow: "TRACKING / RECOVERY",
    title: "探索の進捗",
    description: "管理者が手動で記録したアーカイブ状況ごとに、各作品の探索・整理状況を確認できます。",
    statsAria: "全体のアーカイブ状況統計",
    noteTitle: "状況はファイルの入手可否と同一ではありません",
    noteBody: "上部の件数はアーカイブ全体の集計であり、絞り込みの影響を受けません。アーカイブ状況・ファイル保管・ダウンロード権限はそれぞれ独立して管理されています。",
    listHeading: "状況別明細",
    matchedCount: total => `該当 ${total} 件`,
    tableCaption: "探索状況の一覧",
    paginationAria: "探索状況のページ送り",
  },
  map: {
    metaTitle: "関係マップ · グループ別目録",
    metaDesc: "作者別・歴史的出典サイト別に初期ネット MIDI 作品をまとめ、ファイル保管状況と配布条件を一覧できます。",
    eyebrow: "ATLAS / GROUPS",
    title: "関係マップ · グループ別目録",
    description: "作者または出典ごとに作品を束ね、各グループのファイル保管数と配布条件を確認できます。",
    modeAria: "グループ軸の切り替え",
    byAuthor: "作者別",
    bySource: "出典別",
    authorIndex: "人物索引",
    sourceIndex: "出典索引",
    groupsCount: total => `${total} グループ`,
    groupStats: (entries, withFiles, downloadable) => `作品 ${entries} · ファイルあり ${withFiles} · DL可 ${downloadable}`,
    filterGroupsPlaceholder: "このページのグループを絞り込む…",
    filterGroupsAria: "現在のページのグループを名称で絞り込む",
    filterGroupsMatch: (shown, total) => `${shown} / ${total} グループ一致`,
    filterGroupsEmpty: "このページに一致するグループがありません。ページを切り替えるかサイト内検索をご利用ください。",
    searchWholeArchive: "アーカイブ全体を検索 →",
    emptyGroupsTitle: "このページにグループがありません",
    emptyGroupsDesc: "クレジットや出典に基づいてグループを生成します。未登録の項目は保留グループにまとめられます。",
    groupPaginationAria: "グループ一覧のページ送り",
    statsNoteSummary: "集計基準",
    statsNoteBody: "グループ内は作品単位で重複排除しています。1 作品が複数の作者や出典に属する場合があります。",
    worksEyebrow: "GROUP / WORKS",
    selectGroupHeading: "グループを選択してください",
    clearSelection: "選択を解除",
    groupMatched: total => `このグループに ${total} 件`,
    groupTableCaption: "選択中グループの作品",
    groupWorksPaginationAria: "グループ内作品のページ送り",
    promptTitle: "左側の索引から探索を開始",
    promptDesc: "作者または出典サイトを選ぶと、該当グループの全作品とファイル状況が表示されます。",
  },
  overview: {
    metaTitle: "アーカイブ概要",
    metaDesc: "初期ネット MIDI 作品・人物・ファイル・出典の全体統計と、最近の更新・未確認項目をまとめて確認できます。",
    eyebrow: "LEDGER / OVERVIEW",
    title: "アーカイブ概要",
    description: "1 つの曲、1 人の作者、あるいは古い個人サイトから初期ネット MIDI の足跡をたどります。",
    browseAllMidis: "全 MIDI 目録を見る",
    recoveryHeading: "探索の進捗",
    viewStatusDetails: "状況別明細を見る →",
    recentHeading: "最近の更新",
    recentSub: "更新日時順 · 最大 6 件",
    allArchives: "すべての記録 →",
    recentEmpty: "まだ登録された記録はありません。",
    attentionHeading: "要確認・探索中",
    attentionSub: "未アーカイブの項目 · 最大 6 件",
    continueRecovery: "探索を続ける →",
    attentionEmpty: "現在未アーカイブの項目はありません。",
    mapCalloutTitle: "人物と出典サイトから散逸した作品をつなぐ",
    mapCalloutDesc: "作者・出典ごとに作品を整理し、ファイル保管と配布権限を一望できます。",
    openMap: "関係マップを開く →",
  },
  search: {
    metaTitle: "アーカイブ検索",
    metaDesc: "作品名・slug・人物名・旧名義・出典名から初期ネット MIDI アーカイブを横断検索できます。",
    eyebrow: "SEARCH / ARCHIVE",
    title: "アーカイブ検索",
    description: "作品名・slug・人物名・別名義・出典名で検索できます。",
    invalidTitle: "検索条件が無効です",
    invalidDesc: "1〜200 バイト以内のキーワードを入力して、1 ページ目から再検索してください。",
    resetSearch: "検索をリセット",
    personNotFoundTitle: "人物が見つかりません",
    personNotFoundDesc: "指定された人物アーカイブは削除されたか、リンクに誤りがあります。",
    browsePeople: "人物一覧を見る",
    promptTitle: "キーワードを入力して検索",
    promptDesc: "作品名・slug・人物名・旧名義・出典サイト名に対応しています。",
    personFilterLabel: "人物：",
    keywordLabel: q => `· キーワード：「${q}」`,
    clearPersonFilter: "人物絞り込みを解除",
    resultsFor: q => `「${q}」の検索結果`,
    worksHeading: "作品",
    peopleHeading: "人物",
    worksPageOutOfRange: "作品ページ番号が範囲外です",
    noMatchingWorks: "一致する作品がありません",
    backWorksFirst: "作品の 1 ページ目へ戻る",
    worksPaginationAria: "作品検索結果のページ送り",
    peoplePageOutOfRange: "人物ページ番号が範囲外です",
    noMatchingPeople: "一致する人物がありません",
    backPeopleFirst: "人物の 1 ページ目へ戻る",
    peoplePaginationAria: "人物検索結果のページ送り",
  },
  articles: {
    metaTitle: "アーカイブ記事",
    metaDesc: "初期ネット MIDI 作品、作者の経歴、旧サイトや探索経緯をまとめた考証記事一覧。",
    eyebrow: "RESEARCH / ARTICLES",
    title: "アーカイブ記事",
    description: "MIDI 作品・作者・出典に関する調査ノートと考証記録です。",
    emptyPage: "このページに記事はありません。",
    emptyAll: "公開された記事はまだありません。",
    paginationAria: "記事一覧のページ送り",
    fallbackMetaTitle: "記事",
    editArticle: "記事を編集",
    updatedOn: date => `更新日 ${date}`,
    tocAria: "記事目次",
    linkedMidis: "関連 MIDI",
    linkedPeople: "関連人物",
    relatedHeading: "関連記事",
    relatedUnavailable: "関連記事を読み込めませんでした。",
    browseArticles: "記事一覧を見る",
    viewAllRelated: "すべての関連記事を見る →",
    relatedPageTitle: "関連記事",
    relatedCountDesc: (total, kind) => `この${kind === "midi" ? " MIDI" : "人物"}に関連する記事は全 ${total} 件です。`,
    relatedPageOutOfRange: "ページ番号が範囲外です",
    relatedEmpty: "関連記事はありません",
    relatedPaginationAria: "関連記事のページ送り",
  },
  about: {
    metaTitle: "このアーカイブについて",
    metaDesc: "初期ネット MIDI 作品・人物・出典・発掘記録を収集し、旧サイトや同人ゲームから来歴をたどるデジタルアーカイブです。",
    eyebrow: "ABOUT / ARCHIVE",
    title: "このアーカイブについて",
    navAria: "案内目次",
    navIntro: "プロジェクト概要",
    navRights: "権利と配布",
    navCite: "引用方法",
    navJoin: "参加・協力",
    navContact: "連絡先",
    introHeading: "プロジェクト概要",
    introP1: "Lost MIDI Archive は初期インターネット時代の MIDI 作品を保存・調査するデジタルアーカイブです。旧個人サイト、掲示板、同人ゲームパッケージ、個人コレクションから作品を探し、クレジット・流通経路・発掘の記録を残しています。",
    introP2: "各記録にはクレジット、推定年代、アーカイブ状況を記載し、歴史的出典（元 URL・アーカイブスナップショット・確認状況）、発掘経緯、ファイル情報（元ファイル名・SHA-256 ハッシュ・配布可否）を分離して管理しています。",
    introP3Parts: ["アーカイブ状況は 3 段階のみです。", "未発見", "は手がかりのみの段階、", "確認中", "は照合中の段階、", "アーカイブ済", "は確認完了を示します。不確かな年代には「頃」を付し、未確認の作者は「作者未確認」のまま残します。"],
    rightsHeading: "権利と配布について",
    rightsBody: "歴史的出典・著作権状態・配布許諾はそれぞれ独立して記録しています。ファイルのダウンロードや再配布の可否は各作品の権利情報と原規約に従います。非公開ファイルについてのご相談は管理者までご連絡ください。",
    reviewHeading: "訂正と審査体制",
    reviewP1Before: "メンテナーによる追加・編集・削除提案は管理者の審査を経て反映されます。サイトの機能更新は",
    reviewP1Link: "更新履歴",
    reviewP1After: "をご覧ください。",
    reviewP2: "クレジット・年代・出典・権利表記に誤りを見つけた場合は、元 URL・ウェブアーカイブ・ハッシュ値・ゲーム付属ドキュメントなどの根拠を添えて管理者へお知らせください。",
    citeHeading: "引用方法",
    citeP1Before: "",
    citeP1Link: "MIDI アーカイブ",
    citeP1After: "から各作品ページを開き、「この項目を引用する」からパーマリンクをコピーしてください。将来 slug が変更されてもパーマリンクから常に現在のページへ到達できます。",
    citeExample: "Lost MIDI Archive, 「作品タイトル」, Record #123, パーマリンク, 閲覧日 YYYY-MM-DD.",
    citeP2: "項目の引用は楽曲自体の利用許諾を意味しません。利用・再配布条件は該当項目の権利欄および原作者規約をご確認ください。",
    joinTitle: "1 つの手がかりから探索を始める",
    joinLead: "古いブックマーク、掲示板の添付、フリーゲーム内の BGM も大切な手がかりになります。資料を整理のうえ管理者へご連絡ください。",
    steps: [
      ["01", "手がかりを拾う", "旧サイトの URL、ウェブアーカイブ、ファイル名や記憶の旋律から出発し、初出 URL と確認日時を控えます。"],
      ["02", "複数資料で照合", "異なる時期のページや配布パッケージを比較し、曲名・クレジット・サイズ・音声を確認します。未確定事項は明記します。"],
      ["03", "保全と共有", "元ファイル・URL・スクリーンショットと調査手順を保全し、アップロード前に権利と公開配布許諾を確認します。"],
    ],
    usefulLinksSummary: "よく使う調査リンク",
    usefulLinksEmpty: "調査リンクを整理中です。まずは個人コレクションや信頼できるウェブアーカイブからご確認ください。",
    contactTitle: "管理者への連絡",
    roleOwner: "サイト運営者",
    roleAdmin: "管理者",
  },
  privacy: {
    metaTitle: "Cookie とプライバシー",
    metaDesc: "LostMidi のログイン Cookie、アクセス統計、外部動画設定とプライバシー方針のご案内。",
    title: "Cookie とプライバシー",
    lead: "必須機能のみで LostMidi を閲覧できます。アクセス統計と外部動画の読み込みは個別に選択でき、いつでも変更可能です。",
    storedHeading: "当サイトで保存する情報",
    storedSessionTitle: "ログインセッション",
    storedSessionBody: "管理画面ログイン時に lostmidi_admin を設定します。管理パス内のみで送信され、有効期限は 8 時間、ログアウト時に削除されます。",
    storedConsentTitle: "プライバシー選択",
    storedConsentBody: "同意バナーで選択した内容は lostmidi_consent に 180 日間保存されます。変更時は上書きされ、期限切れや削除後は再度確認が表示されます。",
    storedLocaleTitle: "表示言語",
    storedLocaleBody: "中国語・日本語・英語を切り替えると、選択した言語を lostmidi_locale に 1 年間保存します。表示言語の保持のみに使用し、追跡には利用しません。",
    storedRegisterTitle: "登録と下書き",
    storedRegisterBody: "アカウント登録ページではボット対策のため Cloudflare Turnstile に接続します。管理画面の入力下書きは現在のブラウザタブ内に一時保存されます。",
    optionalHeading: "任意の外部サービス",
    analyticsTitle: "Vercel アクセス統計",
    analyticsBody: "有効にするとページ閲覧イベントを Vercel に送信します。この統計はトラッキング Cookie を使用しません。",
    videoTitle: "Bilibili 動画プレーヤー",
    videoBody: "有効にした場合でも、「Bilibili 動画を読み込む」をクリックするまで外部接続は行われません。無効にすると読み込み済みプレーヤーは解除されます。",
    changeHeading: "設定の変更とお問い合わせ",
    changeBody: "フッターの「Cookie 設定」からいつでも設定を確認・変更できます。データの取り扱いに関するご質問は管理者までご連絡ください。",
    contactLink: "管理者に連絡 →",
  },
  changelog: {
    metaTitle: "更新履歴",
    metaDesc: "Lost MIDI Archive のバージョン履歴と機能改善ログ。",
    title: "更新履歴",
    leadBefore: "サイトの更新内容を記録しています。現在のバージョンは ",
    leadAfter: " です。",
    currentBadge: "現行版",
    permalinkAria: version => `バージョン ${version} へのパーマリンク`,
    originalNote: "※ 各リリースの詳細ログは原文（中国語）で記録されています。",
  },
  cookie: {
    settingsButton: "Cookie 設定",
    bannerHeading: "Cookie の利用について",
    bannerBody: "LostMidi はログイン維持や設定保存に必須 Cookie を使用します。Vercel アクセス統計と Bilibili 動画プレーヤーの有効化は任意で、フッターからいつでも変更できます。",
    privacyLink: "Cookie とプライバシー",
    acceptAll: "すべて許可",
    rejectAll: "すべて拒否",
    customize: "詳細設定",
    dialogTitle: "Cookie 設定",
    dialogIntro: "希望の設定を選んで「設定を保存」を押してください。必須機能のみでもアーカイブを閲覧できます。",
    necessaryTitle: "必須機能",
    necessaryAlways: "常時有効",
    necessaryDesc: "ログイン維持、表示言語・プライバシー設定の保存、登録時のセキュリティ確認に使用します。",
    analyticsTitle: "アクセス統計",
    analyticsDesc: "Vercel によるページ閲覧数の集計を許可します（統計用 Cookie 不使用）。",
    videoTitle: "外部動画",
    videoDesc: "Bilibili プレーヤーの埋め込みを許可します（再生ボタンを押すまで接続しません）。",
    save: "設定を保存",
    cancel: "キャンセル",
    saveError: "ブラウザに設定を保存できませんでした。任意機能はオフのままです。",
  },
  bilibili: {
    setPreference: "外部動画の設定を開く",
    watchOnBili: "Bilibili で見る ↗",
    loadVideo: "▷ Bilibili 動画を読み込む",
    iframeTitle: "Bilibili 動画",
  },
  errorPage: {
    title: "ページを表示できませんでした",
    description: "しばらくしてから再試行してください。問題が続く場合は目録ページへお戻りください。",
    retry: "再試行",
    browseMidis: "MIDI 目録を見る →",
  },
  notFound: {
    title: "この手がかりに該当するページはありません",
    description: "URL に誤りがあるか、項目が移動・未登録の可能性があります。目録や検索からお探しください。",
    backHome: "ホームに戻る",
    searchArchive: "アーカイブを検索",
    browseMidis: "MIDI 目録を見る →",
  },
};

const en: Messages = {
  listSep: ", ",
  skipToMain: "Skip to main content",
  siteTagline: "Digital archive and recovery log for early web MIDI",
  serviceUnavailableBanner: "Archive backend is temporarily unavailable. About and contact information remain accessible.",
  nav: {
    homeAriaSuffix: "Home",
    primaryAria: "Primary navigation",
    midis: "MIDI Catalog",
    people: "People",
    recovery: "Recovery",
    articles: "Articles",
    home: "Home",
    overview: "Overview",
    map: "Atlas",
    about: "About",
    changelog: "Changelog",
    privacy: "Privacy & Cookies",
    search: "Search",
    searchAria: "Search archive",
    siteSearch: "Site Search",
    menu: "Menu",
    openMenuAria: "Open navigation menu",
    closeMenuAria: "Close navigation menu",
    drawerTitle: "Browse Archive",
    catalogGroup: "Catalog",
    moreGroup: "More Pages",
    languageGroup: "Language",
    languageSwitcherAria: "Switch interface language",
  },
  footer: {
    catalogHeading: "Catalog",
    exploreHeading: "Explore & Tools",
    aboutHeading: "About & Maintenance",
    midis: "MIDI Catalog",
    people: "People Index",
    recovery: "Recovery Progress",
    articles: "Archive Articles",
    overview: "Overview",
    map: "Relationship Atlas",
    search: "Search",
    sitemap: "Sitemap (XML)",
    about: "About This Archive",
    changelog: "Changelog",
    privacy: "Privacy & Cookies",
    contact: "Contact Maintainers",
    adminWorkspace: "Member Workspace ↗",
    citeLink: "How to Cite",
    joinLink: "Contribute Leads",
  },
  status: {
    archived: { label: "Archived", description: "Metadata and provenance have been verified and archived." },
    verifying: { label: "Verifying", description: "Leads or candidate files located; verification in progress." },
    lost: { label: "Lost", description: "Known title or source leads; original files still sought." },
  },
  roles: { composer: "Composer", arranger: "Arranger", sequencer: "Sequencer", contributor: "Contributor" },
  copyright: { unknown: "Unconfirmed", public_domain: "Public Domain", licensed: "Licensed", copyrighted: "Copyrighted" },
  distribution: { unknown: "Unconfirmed", permission_granted: "Permission Granted", metadata_only: "Metadata Only", restricted: "Restricted" },
  common: {
    home: "Home",
    breadcrumbsAria: "Breadcrumb",
    dateUnknown: "Date unknown",
    eraUnknown: "Era unknown",
    eraApproxDate: date => `c. ${date}`,
    eraApproxYear: year => `c. ${year}`,
    authorPending: "Creator unconfirmed",
    authorPendingShort: "Credit pending",
    sourcePending: "Source pending",
    sourcePendingShort: "Pending",
    unavailableEyebrow: "ARCHIVE SERVICE",
    unavailableTitle: "Archive temporarily unavailable",
    unavailableDesc: "Please refresh and try again shortly.",
    backHome: "Back to Home",
    emptyTitle: "No records found",
    emptyDesc: "No entries match the current criteria.",
    invalidQueryTitle: "Invalid filter parameters",
    invalidQueryDesc: "Could not parse page number, filter value, or duplicate parameters. Please reset to the default list.",
    resetFilters: "Reset filters",
    firstPage: "First",
    lastPage: "Last",
    prevPage: "← Previous",
    nextPage: "Next →",
    pageNumberAria: page => `Page ${page}`,
    paginationSummary: (total, page, pages) => `${total} entries · Page ${page} of ${pages}`,
    pageOf: (page, pages) => `Page ${page} / ${pages}`,
    dataNote: "“With files” and “Downloadable” count unique works; “Downloadable” reflects distribution permission only and does not guarantee live storage availability.",
    viewDetailsAria: (label, value) => `${label}: ${value}, view details`,
    archivePagination: "Catalog pagination",
    searchPlaceholder: "Search works, people, or sources",
    searchButton: "Search",
    clearInput: "Clear input",
    backToTop: "Back to top",
    close: "Close",
  },
  home: {
    metaTitle: siteName => `${siteName} · Early Web MIDI Digital Archive`,
    metaDescWithStats: (base, entries, people, sources) => `${base} Indexing ${entries} works, ${people} people, and ${sources} historical sources with archive status, file preservation, and download permissions.`,
    eyebrow: "EARLY WEB MIDI DIGITAL ARCHIVE",
    heading: "Recovered Music Archive",
    lead: "Cataloging early web MIDIs scattered across defunct personal sites, indie games, forum attachments, and personal collections — preserving credits, provenance, and recovery trails.",
    quickLinksAria: "Quick links",
    midiCatalogLink: "MIDI Catalog →",
    peopleIndexLink: "People Index",
    recoveryLink: "Recovery Progress",
    mapLink: "Atlas",
    statsAria: "Collection statistics",
    statMidis: "MIDI Records",
    statPeople: "Creators & People",
    statSources: "Historical Sources",
    statFiles: "Linked Files",
    sayingAria: "Archive quote",
    sayingBadge: "Quote",
    recentHeading: "Recent Revisions",
    browseAllLink: "Browse full catalog →",
    recentEmpty: "No entries recorded yet.",
    dataUnavailable: "Archive data is temporarily unavailable. Please refresh shortly.",
    bulletinHeading: "Bulletin",
    bulletinEmpty: "No announcements at the moment. Site updates will be posted here.",
    bulletinUnavailable: "Announcements temporarily unavailable.",
    exploreTitle: "Explore & Contribute",
    exploreStats: (archived, verifying, lost) => `${archived} archived · ${verifying} verifying · ${lost} lost.`,
    exploreFallback: "Organizing scattered early web MIDIs by creator, source, and recovery status.",
    overviewLink: "Overview →",
    recoveryProgressLink: "Recovery Progress →",
    contributeLink: "Submit Leads ↗",
    articlesHeading: "Archive Articles",
    allArticlesLink: "All Articles →",
  },
  catalog: {
    metaTitle: "MIDI Archive Catalog",
    metaDesc: "Browse all cataloged early web MIDI works. Filter by archive status, creator, historical source, and recent updates.",
    eyebrow: "CATALOG / MIDI",
    title: "MIDI Catalog",
    description: "Browse works, credits, and historical sources in one catalog. Filter by archive status or explore by creator and source groups.",
    currentScope: "Active scope: ",
    personIdLabel: id => `Person #${id}`,
    sourceLabel: source => `Source “${source}”`,
    missingAuthor: "Uncredited",
    missingSource: "Missing source",
    clearAllFilters: "Clear all filters",
    filterHeading: "Filter Catalog",
    filterFormAria: "Filter archive entries",
    keywordFilter: "Keyword",
    keywordPlaceholder: "Title, slug, or note…",
    completenessFilter: "Metadata",
    allCompleteness: "Any",
    keywordChip: q => `Keyword “${q}”`,
    removeFilterAria: label => `Remove filter: ${label}`,
    statusFilter: "Archive Status",
    allStatuses: "All statuses",
    sortLabel: "Sort by",
    sortUpdated: "Recently updated",
    sortTitle: "Work title",
    applyFilters: "Apply filters",
    resetSortStatus: "Reset filters",
    filteredResults: "Filtered Results",
    allWorks: "All Works",
    countAndSort: (total, byTitle) => `${total} entries · Sorted by ${byTitle ? "title" : "recent updates"}`,
    tableCaption: "MIDI archive list",
    tableCaptionDetail: caption => `${caption}: work, credits, historical sources, archive status, and files`,
    colWorkEra: "Work / Era",
    colCredits: "Credits",
    colSources: "Historical Sources",
    colStatus: "Status",
    colFiles: "Files",
    tableEmpty: "No matching entries on this page. Adjust filters or return to page 1.",
    fileCount: n => `${n} file${n === 1 ? "" : "s"}`,
    noFilesShort: "No files",
    noDownload: "Unavailable",
    download: "Download",
    downloadFile: "Download file",
    downloading: "Downloading…",
    selectVersion: "Select a file version.",
    versionPickerAria: title => `File versions for ${title}`,
    downloadAria: title => `Download: ${title}`,
    downloadFileAria: filename => `Download file: ${filename}`,
    downloadLoading: "Fetching file, please wait…",
    downloadSuccess: "Download started. Check your browser downloads.",
    downloadFailed: "Download failed. Check your connection and retry.",
    downloadStaffFailed: "Could not fetch verified file. Check your login status and retry.",
    downloadInvalid: "Download service returned an invalid response. Please try again later.",
    downloadContact: "Contact us to request access",
    downloadErrors: {
      403: "This file is not cleared for public distribution, is restricted, or is metadata-only. Please contact maintainers with your intended use.",
      404: "Record or file not found. Refresh the page and try again.",
      503: "Download service is temporarily unavailable. Please retry later.",
      504: "Download request timed out. Please retry later.",
    },
    metricMidisNote: "Cataloged works",
    metricPeopleNote: "Creators & contributors",
    metricSourcesNote: "Recorded sites & sources",
    metricFilesLabel: "File Records",
    metricFilesNote: "Total linked files",
  },
  midiDetail: {
    fallbackMetaTitle: "Archive Record",
    editMidi: "Edit MIDI",
    estimatedTime: "Estimated era: ",
    unknownShort: "Unknown",
    lastUpdated: "Last updated: ",
    tocAria: "On this page",
    tocHeading: "On This Page",
    credits: "People & Credits",
    contributors: "Archive Contributors",
    sources: "Historical Sources",
    recovery: "Recovery Log",
    files: "File Information",
    rights: "Rights & Licensing",
    cite: "Cite This Record",
    noDescription: "No description yet.",
    contributorsIntro: "Staff accounts that submitted or refined this record.",
    noContributors: "No verified contributor records yet.",
    sourcesCount: n => `${n} lead${n === 1 ? "" : "s"}; expand an item for details.`,
    attachmentsCount: n => ` · ${n} attachment${n === 1 ? "" : "s"}`,
    firstLastSeen: (first, last) => `First seen ${first} · Last seen ${last}`,
    firstSeen: date => `First seen ${date}`,
    lastSeen: date => `Last seen ${date}`,
    checkedAt: date => `Verified ${date}`,
    credibilityLabel: score => `Confidence ${score}/5`,
    viewSameSource: "Browse same-source works →",
    sourceTypes: {
      "原站曲页": "Original Site",
      "游戏发行来源": "Game Release",
      archive: "Web Archive",
      search_index: "Search Index",
      "视频网站": "Video Platform",
      "视觉小说,视频网站": "Visual Novel / Video",
      other: "Other Lead",
    },
    originalUrl: "Original URL",
    waybackUrl: "Web Snapshot",
    noSourceNotes: "No additional notes.",
    noSources: "No historical sources recorded yet.",
    finderUnknown: "Finder unknown",
    evidenceNotes: "Evidence",
    notAddedYet: "Not added yet",
    noRecovery: "No recovery events recorded yet.",
    noFilesYet: "No files archived yet; metadata only.",
    filename: "Filename",
    format: "Format",
    duration: "Duration",
    midiTracks: "MIDI Tracks",
    verification: "Verification",
    discoveredAt: "Discovered",
    sha256: "SHA-256 Digest",
    redistributionProhibited: "Redistribution is prohibited by the creator. Email maintainers if you have an inquiry.",
    distributionUnconfirmed: "Public distribution permission is unconfirmed. Contact maintainers for inquiries.",
    copyrightStatus: "Copyright Status",
    distributionPermission: "Distribution Permission",
    license: "License",
    rightsHolder: "Rights Holder",
    unconfirmed: "Unconfirmed",
    copyPermalink: "Copy permalink",
    permalinkCopied: "Permalink copied",
    permalinkCopyFailed: "Could not copy automatically. Please copy the link manually.",
    citeHint: id => `Please include the work title, archive record #${id}, and access date when citing.`,
    loadingRelatedEntries: "Loading related records…",
    loadingRelatedArticles: "Loading related articles…",
    relatedEntriesHeading: "Related Records",
    sameSource: name => `Same Source · ${name}`,
    sameAuthor: name => `Same Creator · ${name}`,
    viewAll: "View all →",
    usageTermsButton: "Usage Terms",
    usageTermsEyebrow: "CREATOR USAGE TERMS",
    usageTermsAria: author => `Usage terms by ${author}`,
  },
  people: {
    metaTitle: "Creators & People",
    metaDesc: "Directory of early web MIDI composers, arrangers, and sequencers, searchable by historical aliases with linked works and sites.",
    eyebrow: "INDEX / PEOPLE",
    title: "Creators & People",
    description: "Composers, arrangers, and sequencers searchable by historical aliases; work counts are deduplicated by work.",
    searchPlaceholder: "Search name or alias…",
    searchAria: "Search person name or historical alias",
    searchButton: "Search People",
    clearSearch: "Clear search",
    matchHeading: q => `Matches for “${q}”`,
    indexHeading: "People Index",
    totalCount: total => `${total} total`,
    recordLabel: id => `Record #${id}`,
    worksCount: n => `${n} work${n === 1 ? "" : "s"}`,
    aliasesLabel: "Aliases: ",
    aliasesEmpty: "None recorded",
    fallbackBio: "Biography pending; known credits and linked works are preserved in this profile.",
    viewProfile: "View profile →",
    relatedWorks: "Related Works",
    workGroups: "Work Groups",
    emptyTitle: "No people on this page",
    emptyDesc: "Recorded creators, aliases, and linked works will appear here.",
    paginationAria: "People pagination",
    detailFallbackMetaTitle: "Person Profile",
    bioHeading: "Biography",
    bioEmpty: "Biography pending.",
    aliasesHeading: "Historical Aliases",
    aliasesEmptyDetail: "No aliases recorded.",
    timelineHeading: "Timeline",
    timeUnconfirmed: "Date unconfirmed",
    sourcesHeading: "Sources",
    unnamedSource: "Untitled source",
    viewSource: "View source ↗",
    rightsHeading: "Usage & Rights",
    externalWorksHeading: "External Credited Works",
    collaboratorsHeading: "Collaborators",
    linksHeading: "Links",
    contactHeading: "Contact",
    loadingWorks: "Loading related works…",
    profileRailTitle: "Profile Facts",
    bioTocAria: "Biography outline",
    searchWorksLink: "Search related works →",
    sourceMapLink: "Source Atlas",
    neighborsAria: "Adjacent profiles",
    facts: {
      country: "Country / Region", activeTime: "Active Period", pronunciation: "Pronunciation", birthText: "Birth",
      birthplace: "Birthplace", residence: "Residence", education: "Education", gender: "Gender", roles: "Roles / Tools",
    },
    siteLabel: "Site",
    birthApprox: "approx.",
    birthUnconfirmed: "unconfirmed",
    worksUnavailable: "Could not load related works.",
    worksSourceCatalogLink: "View MIDI catalog for this source",
    worksPersonCatalogLink: "Filter MIDI catalog by this person",
    worksSourceNote: "Listed from research source links; see each entry for individual credits.",
    worksEmptyPage: "No works on this page.",
    worksEmptySource: "No works recorded under this source yet.",
    worksEmptyCredits: "No credited works recorded yet.",
    worksPaginationAria: "Related works pagination",
  },
  recovery: {
    metaTitle: "Recovery Progress",
    metaDesc: "Track recovery status across archived, verifying, and lost early web MIDI works.",
    eyebrow: "TRACKING / RECOVERY",
    title: "Recovery Progress",
    description: "Inspect the manually verified archival status and research progress of every record.",
    statsAria: "Global archive status statistics",
    noteTitle: "Archive status is independent from file availability",
    noteBody: "The counts above cover the entire archive and do not change with filters. Status is manually curated independently from file preservation and public download permissions.",
    listHeading: "Status Breakdown",
    matchedCount: total => `${total} matching records`,
    tableCaption: "Recovery status breakdown",
    paginationAria: "Recovery pagination",
  },
  map: {
    metaTitle: "Relationship Atlas · Groups",
    metaDesc: "Group early web MIDI works by creator or historical source site to inspect file preservation and download permissions.",
    eyebrow: "ATLAS / GROUPS",
    title: "Relationship Atlas · Groups",
    description: "Browse works grouped by creator or historical source, along with file preservation and download status.",
    modeAria: "Grouping mode",
    byAuthor: "By Creator",
    bySource: "By Source",
    authorIndex: "People Index",
    sourceIndex: "Source Index",
    groupsCount: total => `${total} groups`,
    groupStats: (entries, withFiles, downloadable) => `${entries} works · ${withFiles} with files · ${downloadable} downloadable`,
    filterGroupsPlaceholder: "Filter groups on this page…",
    filterGroupsAria: "Filter groups on the current page by name",
    filterGroupsMatch: (shown, total) => `${shown} / ${total} groups shown`,
    filterGroupsEmpty: "No groups match on this page. Switch pages or search the full archive.",
    searchWholeArchive: "Search full archive →",
    emptyGroupsTitle: "No groups on this page",
    emptyGroupsDesc: "Groups are generated from recorded credits and sources; unattributed works appear under pending groups.",
    groupPaginationAria: "Group pagination",
    statsNoteSummary: "Counting Notes",
    statsNoteBody: "Counts are deduplicated per group; a single work may belong to multiple creators or sources.",
    worksEyebrow: "GROUP / WORKS",
    selectGroupHeading: "Select a group",
    clearSelection: "Clear selection",
    groupMatched: total => `${total} matching entries in this group`,
    groupTableCaption: "Works in selected group",
    groupWorksPaginationAria: "Group works pagination",
    promptTitle: "Start from the index on the left",
    promptDesc: "Choose a creator or historical source to view all works and file preservation details in that group.",
  },
  overview: {
    metaTitle: "Archive Overview",
    metaDesc: "Summary statistics for early web MIDI works, people, files, historical sources, recent updates, and items needing attention.",
    eyebrow: "LEDGER / OVERVIEW",
    title: "Archive Overview",
    description: "Trace the origins of early web MIDIs starting from a work, a creator, or a defunct website.",
    browseAllMidis: "Browse All MIDIs",
    recoveryHeading: "Recovery Progress",
    viewStatusDetails: "View status details →",
    recentHeading: "Recently Updated",
    recentSub: "Sorted by modification time · up to 6 entries",
    allArchives: "All records →",
    recentEmpty: "No entries recorded yet.",
    attentionHeading: "Needs Attention",
    attentionSub: "Not yet marked archived · up to 6 entries",
    continueRecovery: "Continue recovery →",
    attentionEmpty: "No unarchived entries at the moment.",
    mapCalloutTitle: "Connect scattered works by creator and source",
    mapCalloutDesc: "Browse works grouped by creator or historical site with file and download coverage.",
    openMap: "Open Atlas →",
  },
  search: {
    metaTitle: "Search Archive",
    metaDesc: "Search early web MIDI records by work title, slug, person name, alias, or historical source.",
    eyebrow: "SEARCH / ARCHIVE",
    title: "Search Archive",
    description: "Search by work title, slug, creator name, historical alias, or source name.",
    invalidTitle: "Invalid search query",
    invalidDesc: "Enter a keyword between 1 and 200 UTF-8 bytes and restart from page 1.",
    resetSearch: "Reset search",
    personNotFoundTitle: "Person not found",
    personNotFoundDesc: "This person profile may have been deleted or the link is invalid.",
    browsePeople: "Browse people",
    promptTitle: "Enter a keyword to search",
    promptDesc: "Supports work titles, slugs, creator names, aliases, and historical sources.",
    personFilterLabel: "Person: ",
    keywordLabel: q => `· Keyword: “${q}”`,
    clearPersonFilter: "Clear person filter",
    resultsFor: q => `Search results for “${q}”`,
    worksHeading: "Works",
    peopleHeading: "People",
    worksPageOutOfRange: "Works page out of range",
    noMatchingWorks: "No matching works",
    backWorksFirst: "Back to works page 1",
    worksPaginationAria: "Work search pagination",
    peoplePageOutOfRange: "People page out of range",
    noMatchingPeople: "No matching people",
    backPeopleFirst: "Back to people page 1",
    peoplePaginationAria: "People search pagination",
  },
  articles: {
    metaTitle: "Archive Articles",
    metaDesc: "Research write-ups covering early web MIDI works, creators, historical websites, and recovery trails.",
    eyebrow: "RESEARCH / ARTICLES",
    title: "Archive Articles",
    description: "Research essays and recovery notes documenting MIDI works, creators, and provenance.",
    emptyPage: "No articles on this page.",
    emptyAll: "No published articles yet.",
    paginationAria: "Articles pagination",
    fallbackMetaTitle: "Article",
    editArticle: "Edit Article",
    updatedOn: date => `Updated ${date}`,
    tocAria: "Article outline",
    linkedMidis: "Linked MIDIs",
    linkedPeople: "Linked People",
    relatedHeading: "Related Articles",
    relatedUnavailable: "Related articles are temporarily unavailable.",
    browseArticles: "Browse articles",
    viewAllRelated: "View all related articles →",
    relatedPageTitle: "Related Articles",
    relatedCountDesc: (total, kind) => `${total} article${total === 1 ? "" : "s"} linked to this ${kind === "midi" ? "MIDI" : "person"}.`,
    relatedPageOutOfRange: "Page out of range",
    relatedEmpty: "No related articles",
    relatedPaginationAria: "Related articles pagination",
  },
  about: {
    metaTitle: "About",
    metaDesc: "A digital archive preserving early web MIDI works, creators, historical sources, and recovery logs.",
    eyebrow: "ABOUT / ARCHIVE",
    title: "About This Archive",
    navAria: "About navigation",
    navIntro: "Introduction",
    navRights: "Rights",
    navCite: "Citation",
    navJoin: "Contribute",
    navContact: "Contact",
    introHeading: "Introduction",
    introP1: "Lost MIDI Archive preserves early web MIDI works. We trace pieces across defunct personal websites, forums, indie game packages, and private collections, recording credits, provenance, and recovery history.",
    introP2: "Each record tracks credits, estimated era, and archive status. Historical sources include original URLs, snapshots, and verification notes. File records preserve original filenames, SHA-256 digests, and distribution permissions.",
    introP3Parts: ["Archive status uses three states: ", "Lost", " means only leads exist, ", "Verifying", " means material is under review, and ", "Archived", " means verified. Uncertain dates use “c.” and unknown creators stay “Unconfirmed” rather than guessing."],
    rightsHeading: "Rights & Distribution",
    rightsBody: "Historical sources, copyright status, and distribution permissions are recorded independently. Download and redistribution depend on each record’s license and creator terms. Contact maintainers for non-public files.",
    reviewHeading: "Corrections & Review",
    reviewP1Before: "Maintainer proposals for creations, edits, and deletions are reviewed by administrators. See the ",
    reviewP1Link: "Changelog",
    reviewP1After: " for site updates.",
    reviewP2: "If you spot an error in credits, dates, sources, or rights, please contact us with verifiable materials such as original URLs, web snapshots, file digests, or game package readmes.",
    citeHeading: "How to Cite",
    citeP1Before: "Open any work in the ",
    citeP1Link: "MIDI Catalog",
    citeP1After: " and copy its stable permalink under “Cite This Record”. Permalinks stay valid even if a work’s slug changes.",
    citeExample: "Lost MIDI Archive, “Work Title”, Record #123, Permalink, accessed YYYY-MM-DD.",
    citeP2: "Citing a record does not grant rights to the work itself; refer to the record’s rights section and original creator terms for usage or redistribution.",
    joinTitle: "Start Exploring from a Single Lead",
    joinLead: "Old bookmarks, forum attachments, and indie game BGMs can all become valuable leads. Organize your materials and reach out to the maintainers.",
    steps: [
      ["01", "Pick a Lead", "Start from old bookmarks, web snapshots, filenames, or a remembered melody, noting original URLs and dates."],
      ["02", "Cross-Check", "Compare archived pages, credits, file sizes, and audio across eras; clearly mark any unresolved uncertainty."],
      ["03", "Preserve & Share", "Keep original files, URLs, and screenshots along with your research notes. Confirm rights before public upload."],
    ],
    usefulLinksSummary: "Useful Research Links",
    usefulLinksEmpty: "Research links are being curated. Start with personal collections and trusted web archives.",
    contactTitle: "Contact Maintainers",
    roleOwner: "Site Owner",
    roleAdmin: "Administrator",
  },
  privacy: {
    metaTitle: "Cookies & Privacy",
    metaDesc: "Learn about LostMidi’s session cookies, analytics, external video controls, and how to manage your preferences.",
    title: "Cookies & Privacy",
    lead: "You can browse LostMidi using essential functionality only. Analytics and external video players are opt-in and can be changed anytime.",
    storedHeading: "What This Site Stores",
    storedSessionTitle: "Admin Session",
    storedSessionBody: "Signing into the workspace sets lostmidi_admin strictly on admin paths for 8 hours, cleared on sign-out.",
    storedConsentTitle: "Consent Preferences",
    storedConsentBody: "Your cookie choices are stored in lostmidi_consent for 180 days. Updating settings replaces the record; expiry or policy changes prompt again.",
    storedLocaleTitle: "Interface Language",
    storedLocaleBody: "Switching between Chinese, Japanese, and English saves lostmidi_locale for 1 year solely to remember your display language, never for tracking.",
    storedRegisterTitle: "Registration & Drafts",
    storedRegisterBody: "Account registration uses Cloudflare Turnstile for bot protection. Workspace form drafts are stored locally in the current browser tab.",
    optionalHeading: "Optional External Services",
    analyticsTitle: "Vercel Web Analytics",
    analyticsBody: "When enabled, page view events are sent to Vercel to understand traffic. This service does not set analytics cookies.",
    videoTitle: "Bilibili Video Player",
    videoBody: "Even when enabled, the browser only connects to Bilibili after you click “Load Bilibili video”. Disabling removes embedded players immediately.",
    changeHeading: "Update Preferences or Contact Us",
    changeBody: "Use “Cookie Settings” in the footer anytime to review or change your choices. Contact the site owner if you have privacy questions.",
    contactLink: "Contact Site Owner →",
  },
  changelog: {
    metaTitle: "Changelog",
    metaDesc: "Release history and feature updates for Lost MIDI Archive.",
    title: "Changelog",
    leadBefore: "Tracking every update to the archive. Current version: ",
    leadAfter: ".",
    currentBadge: "Current",
    permalinkAria: version => `Permalink to version ${version}`,
    originalNote: "Note: Historical release notes are preserved in their original Chinese text.",
  },
  cookie: {
    settingsButton: "Cookie Settings",
    bannerHeading: "About Cookies on This Site",
    bannerBody: "LostMidi uses essential cookies for login and saving your preferences. Vercel Analytics and Bilibili video embeds are optional and can be changed anytime in the footer.",
    privacyLink: "Cookies & Privacy",
    acceptAll: "Accept All",
    rejectAll: "Reject All",
    customize: "Customize",
    dialogTitle: "Cookie Settings",
    dialogIntro: "Choose your preferences and click “Save”. You can browse the archive with essential features only.",
    necessaryTitle: "Essential",
    necessaryAlways: "Always on",
    necessaryDesc: "Maintains login sessions, saves language and privacy preferences, and secures registration.",
    analyticsTitle: "Web Analytics",
    analyticsDesc: "Allows Vercel to record anonymous page views without analytics cookies.",
    videoTitle: "External Video",
    videoDesc: "Allows loading Bilibili video players on click.",
    save: "Save Preferences",
    cancel: "Cancel",
    saveError: "Could not save preferences in your browser. Optional features remain disabled.",
  },
  bilibili: {
    setPreference: "Enable External Video",
    watchOnBili: "Watch on Bilibili ↗",
    loadVideo: "▷ Load Bilibili Video",
    iframeTitle: "Bilibili Video",
  },
  errorPage: {
    title: "This page is temporarily unavailable",
    description: "Please try again shortly, or return to the catalog to continue browsing.",
    retry: "Try Again",
    browseMidis: "Browse MIDI Catalog →",
  },
  notFound: {
    title: "No page matches this lead",
    description: "The URL may be incorrect, moved, or not yet archived. Return to the catalog or search by title or creator.",
    backHome: "Back to Home",
    searchArchive: "Search Archive",
    browseMidis: "Browse MIDI Catalog →",
  },
};

const DICTIONARIES: Record<Locale, Messages> = { zh, ja, en };

export function getMessages(locale: Locale): Messages {
  return DICTIONARIES[locale] ?? zh;
}
