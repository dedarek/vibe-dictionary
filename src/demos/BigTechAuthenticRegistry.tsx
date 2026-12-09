import type { BIGTECH_AUTHENTIC_EFFECTS } from '../data/bigTechAuthenticPack'
import { demoPack, type DemoEntry } from './demoPack'

const apple = demoPack(() => import('./BigTechAuthenticCasesDemos'))
const google = demoPack(() => import('./authentic/Google'))
const openai = demoPack(() => import('./authentic/OpenAI'))
const aws = demoPack(() => import('./authentic/AWS'))
const tencent = demoPack(() => import('./authentic/Tencent'))
const linear = demoPack(() => import('./authentic/LinearVercel'))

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
} satisfies Record<CaseSlug, DemoEntry>

export const BIGTECH_AUTHENTIC_DEMO_MAP: Record<string, DemoEntry> = demos
