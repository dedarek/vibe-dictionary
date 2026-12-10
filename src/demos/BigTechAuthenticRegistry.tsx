import type { BIGTECH_AUTHENTIC_EFFECTS } from '../data/bigTechAuthenticPack'
import { demoPack, type DemoEntry } from './demoPack'

const apple = demoPack(() => import('./BigTechAuthenticCasesDemos'))
const appleBatch2 = demoPack(() => import('./authentic/AppleBatch2'))
const google = demoPack(() => import('./authentic/Google'))
const googleBatch2 = demoPack(() => import('./authentic/GoogleBatch2'))
const openai = demoPack(() => import('./authentic/OpenAI'))
const openaiBatch2 = demoPack(() => import('./authentic/OpenAIBatch2'))
const aws = demoPack(() => import('./authentic/AWS'))
const awsBatch2 = demoPack(() => import('./authentic/AWSBatch2'))
const tencent = demoPack(() => import('./authentic/Tencent'))
const linear = demoPack(() => import('./authentic/LinearVercel'))

const figma = demoPack(() => import('./authentic/Figma'))
const notion = demoPack(() => import('./authentic/Notion'))
const stripe = demoPack(() => import('./authentic/Stripe'))

const microsoft = demoPack(() => import('./authentic/VSCode'))
const alibaba = demoPack(() => import('./authentic/AntDesign'))
const github = demoPack(() => import('./authentic/GitHub'))

const bytedance = demoPack(() => import('./authentic/ByteDance'))
const anthropic = demoPack(() => import('./authentic/Anthropic'))

const airbnb = demoPack(() => import('./authentic/Airbnb'))

const shopify = demoPack(() => import('./authentic/Shopify'))

type CaseSlug = (typeof BIGTECH_AUTHENTIC_EFFECTS)[number]['slug']

const demos = {
  'case-apple-spec-bento': apple(m => m.AppleSpecBento),
  'case-apple-dynamic-island': apple(m => m.AppleDynamicIsland),
  'case-apple-control-center': apple(m => m.AppleControlCenter),
  'case-apple-store-picker': apple(m => m.AppleStorePicker),
  'case-apple-visionos-ornament': apple(m => m.AppleVisionOrnament),
  'case-google-m3-rail-fab': google(m => m.GoogleNavigationRail),
  'case-google-gemini-composer': google(m => m.GoogleGeminiComposer),
  'case-google-workspace-share': google(m => m.GoogleWorkspaceShare),
  'case-google-m3-segmented': google(m => m.GoogleSegmentedFilters),
  'case-google-ai-overview': google(m => m.GoogleAiOverview),
  'case-openai-chatgpt-composer': openai(m => m.OpenAiChatComposer),
  'case-openai-reasoning-trace': openai(m => m.OpenAiReasoningTrace),
  'case-openai-playground': openai(m => m.OpenAiPlayground),
  'case-openai-usage-meter': openai(m => m.OpenAiUsageMeter),
  'case-openai-codex-task': openai(m => m.OpenAiCodexTask),
  'case-aws-flashbar': aws(m => m.AwsFlashbar),
  'case-aws-keyvalue-summary': aws(m => m.AwsKeyValueSummary),
  'case-aws-ec2-table': aws(m => m.AwsEc2Table),
  'case-aws-sidenav-breadcrumb': aws(m => m.AwsNavigationBreadcrumb),
  'case-aws-iam-policy-toggle': aws(m => m.AwsIamPolicy),
  'case-tencent-tdesign-toolbar': tencent(m => m.TencentTDesignToolbar),
  'case-tencent-approval-stepper': tencent(m => m.TencentApprovalStepper),
  'case-tencent-weui-actionsheet': tencent(m => m.TencentWeUiActionSheet),
  'case-tencent-wechat-capsule': tencent(m => m.TencentWechatCapsule),
  'case-tencent-cloud-monitor': tencent(m => m.TencentCloudMonitor),
  'case-linear-issue-row': linear(m => m.LinearIssueRow),
  'case-linear-view-filter': linear(m => m.LinearViewFilter),
  'case-vercel-deployment-card': linear(m => m.VercelDeploymentCard),
  'case-vercel-edge-regions': linear(m => m.VercelEdgeRegions),
  'case-vercel-geist-cli': linear(m => m.VercelGeistCli),
  'case-figma-auto-layout': figma(m => m.FigmaAutoLayout),
  'case-figma-fill': figma(m => m.FigmaFill),
  'case-figma-layers': figma(m => m.FigmaLayers),
  'case-figma-constraints': figma(m => m.FigmaConstraints),
  'case-figma-variants': figma(m => m.FigmaVariants),
  'case-notion-slash-menu': notion(m => m.NotionSlashMenu),
  'case-notion-database-filter': notion(m => m.NotionDatabaseFilter),
  'case-notion-toggle-list': notion(m => m.NotionToggleList),
  'case-notion-synced-block': notion(m => m.NotionSyncedBlock),
  'case-notion-status-board': notion(m => m.NotionStatusBoard),
  'case-stripe-payments': stripe(m => m.StripePayments),
  'case-stripe-invoice': stripe(m => m.StripeInvoice),
  'case-stripe-subscription-quantity': stripe(m => m.StripeSubscriptionQuantity),
  'case-stripe-payout': stripe(m => m.StripePayout),
  'case-stripe-event-deliveries': stripe(m => m.StripeEventDeliveries),
  'case-vscode-folding': microsoft(m => m.VSCodeFolding),
  'case-vscode-staging': microsoft(m => m.VSCodeStaging),
  'case-vscode-breakpoints': microsoft(m => m.VSCodeBreakpoints),
  'case-vscode-problems': microsoft(m => m.VSCodeProblems),
  'case-vscode-find': microsoft(m => m.VSCodeFind),
  'case-ant-transfer': alibaba(m => m.AntTransfer),
  'case-ant-steps': alibaba(m => m.AntSteps),
  'case-ant-directory': alibaba(m => m.AntDirectory),
  'case-ant-editable-tags': alibaba(m => m.AntEditableTags),
  'case-ant-pagination': alibaba(m => m.AntPagination),
  'case-github-checks': github(m => m.GitHubChecks),
  'case-github-viewed-diff': github(m => m.GitHubViewedDiff),
  'case-github-issues': github(m => m.GitHubIssueList),
  'case-github-task-list': github(m => m.GitHubTaskList),
  'case-github-labels': github(m => m.GitHubLabels),
  'case-anthropic-composer': anthropic(m => m.ClaudeComposer),
  'case-anthropic-artifacts': anthropic(m => m.ClaudeArtifacts),
  'case-anthropic-project-knowledge': anthropic(m => m.ClaudeProjectKnowledge),
  'case-anthropic-project-instructions': anthropic(m => m.ClaudeProjectInstructions),
  'case-anthropic-response-styles': anthropic(m => m.ClaudeResponseStyles),
  'case-anthropic-incognito-chat': anthropic(m => m.ClaudeIncognito),
  'case-anthropic-document-citations': anthropic(m => m.ClaudeCitations),
  'case-anthropic-connector-permissions': anthropic(m => m.ClaudeConnectorPermissions),
  'case-anthropic-code-edit': anthropic(m => m.ClaudeCodeEdit),
  'case-anthropic-code-rewind': anthropic(m => m.ClaudeCodeRewind),
  'case-bytedance-approval-card': bytedance(m => m.LarkApproval),
  'case-bytedance-base-views': bytedance(m => m.LarkBaseViews),
  'case-bytedance-base-slicer': bytedance(m => m.LarkBaseSlicer),
  'case-bytedance-okr-progress': bytedance(m => m.LarkOkr),
  'case-bytedance-messenger-reactions': bytedance(m => m.LarkReactions),
  'case-bytedance-calendar-availability': bytedance(m => m.LarkCalendar),
  'case-bytedance-docs-comment-history': bytedance(m => m.LarkDocThread),
  'case-bytedance-minutes-speaker-timeline': bytedance(m => m.LarkMinutes),
  'case-bytedance-meetings-countdown': bytedance(m => m.LarkCountdown),
  'case-bytedance-chat-poll': bytedance(m => m.LarkChatPoll),
  'case-airbnb-split-search': airbnb(m => m.AirbnbSplitSearch),
  'case-airbnb-guest-picker': airbnb(m => m.AirbnbGuestPicker),
  'case-airbnb-flexible-dates': airbnb(m => m.AirbnbFlexibleDates),
  'case-airbnb-category-rail': airbnb(m => m.AirbnbCategoryRail),
  'case-airbnb-listing-card': airbnb(m => m.AirbnbListingCard),
  'case-airbnb-map-prices': airbnb(m => m.AirbnbMapPrices),
  'case-airbnb-price-breakdown': airbnb(m => m.AirbnbPriceBreakdown),
  'case-airbnb-review-ratings': airbnb(m => m.AirbnbReviewRatings),
  'case-airbnb-host-passport': airbnb(m => m.AirbnbHostPassport),
  'case-airbnb-host-calendar': airbnb(m => m.AirbnbHostCalendar),
  'case-shopify-order-index': shopify(m => m.ShopifyOrderIndex),
  'case-shopify-partial-fulfillment': shopify(m => m.ShopifyFulfillment),
  'case-shopify-order-discount': shopify(m => m.ShopifyOrderDiscount),
  'case-shopify-checkout-summary': shopify(m => m.ShopifyCheckoutSummary),
  'case-shopify-inventory-matrix': shopify(m => m.ShopifyInventoryMatrix),
  'case-shopify-sales-trend': shopify(m => m.ShopifySalesTrend),
  'case-shopify-collection-rules': shopify(m => m.ShopifyCollectionRules),
  'case-shopify-bulk-prices': shopify(m => m.ShopifyBulkPrices),
  'case-shopify-search-listing': shopify(m => m.ShopifySearchListing),
  'case-shopify-pos-smart-grid': shopify(m => m.ShopifyPosGrid),
  'case-apple-finder-gallery': appleBatch2(m => m.AppleFinderGallery),
  'case-apple-reminders-groceries': appleBatch2(m => m.AppleGroceryList),
  'case-apple-photos-filters': appleBatch2(m => m.ApplePhotosFilters),
  'case-apple-clock-stopwatch': appleBatch2(m => m.AppleStopwatch),
  'case-apple-weather-locations': appleBatch2(m => m.AppleWeatherLocations),
  'case-apple-books-themes': appleBatch2(m => m.AppleBooksThemes),
  'case-apple-notes-pinned-folder': appleBatch2(m => m.ApplePinnedNotes),
  'case-apple-safari-tab-groups': appleBatch2(m => m.AppleSafariTabGroups),
  'case-apple-health-sleep-stages': appleBatch2(m => m.AppleSleepStages),
  'case-apple-time-machine-restore': appleBatch2(m => m.AppleTimeMachine),
  'case-google-gmail-snooze': googleBatch2(m => m.GoogleGmailSnooze),
  'case-google-docs-suggested-edits': googleBatch2(m => m.GoogleDocsSuggestions),
  'case-google-calendar-invitation': googleBatch2(m => m.GoogleCalendarInvite),
  'case-google-sheets-dropdown-chips': googleBatch2(m => m.GoogleSheetsDropdown),
  'case-google-keep-checklist': googleBatch2(m => m.GoogleKeepChecklist),
  'case-google-m3-time-dial': googleBatch2(m => m.GoogleTimeDial),
  'case-google-drive-storage': googleBatch2(m => m.GoogleDriveStorage),
  'case-google-photos-album': googleBatch2(m => m.GooglePhotosAlbum),
  'case-google-chrome-tab-group': googleBatch2(m => m.GoogleChromeTabGroup),
  'case-google-studio-realtime': googleBatch2(m => m.GoogleStudioRealtime),
  'case-openai-canvas-versions': openaiBatch2(m => m.OpenAICanvas),
  'case-openai-saved-memories': openaiBatch2(m => m.OpenAIMemory),
  'case-openai-gpt-builder-preview': openaiBatch2(m => m.OpenAIGptBuilder),
  'case-openai-voice-separate-mode': openaiBatch2(m => m.OpenAIVoice),
  'case-openai-sora-storyboard': openaiBatch2(m => m.OpenAISoraStoryboard),
  'case-openai-branch-conversation': openaiBatch2(m => m.OpenAIBranchChat),
  'case-openai-project-chat-move': openaiBatch2(m => m.OpenAIProjectChats),
  'case-openai-batch-job-monitor': openaiBatch2(m => m.OpenAIBatches),
  'case-openai-structured-output-schema': openaiBatch2(m => m.OpenAIStructuredOutput),
  'case-openai-data-analysis-chart': openaiBatch2(m => m.OpenAIDataAnalysis),
  'case-aws-s3-object-versions': awsBatch2(m => m.AwsObjectVersions),
  'case-aws-lambda-test-event': awsBatch2(m => m.AwsLambdaTest),
  'case-aws-cloudformation-stack-events': awsBatch2(m => m.AwsStackEvents),
  'case-aws-dynamodb-explore-items': awsBatch2(m => m.AwsDynamoExplorer),
  'case-aws-cost-explorer-daily': awsBatch2(m => m.AwsCostExplorer),
  'case-aws-cloudwatch-metric-alarm': awsBatch2(m => m.AwsMetricAlarm),
  'case-aws-step-functions-execution': awsBatch2(m => m.AwsExecutionGraph),
  'case-aws-ecs-task-revisions': awsBatch2(m => m.AwsTaskDefinition),
  'case-aws-ebs-modify-volume': awsBatch2(m => m.AwsVolumeSize),
  'case-aws-autoscaling-group-size': awsBatch2(m => m.AwsGroupCapacity),
} satisfies Record<CaseSlug, DemoEntry>

export const BIGTECH_AUTHENTIC_DEMO_MAP: Record<string, DemoEntry> = demos
