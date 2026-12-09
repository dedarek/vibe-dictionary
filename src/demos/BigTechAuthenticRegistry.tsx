import type { ComponentType } from 'react'
import type { BIGTECH_AUTHENTIC_EFFECTS } from '../data/bigTechAuthenticPack'
import * as Cases from './BigTechAuthenticCasesDemos'

type CaseSlug = (typeof BIGTECH_AUTHENTIC_EFFECTS)[number]['slug']

const demos = {
  'case-apple-spec-bento': Cases.AppleSpecBento,
  'case-apple-dynamic-island': Cases.AppleDynamicIsland,
  'case-apple-control-center': Cases.AppleControlCenter,
  'case-apple-store-picker': Cases.AppleStorePicker,
  'case-apple-visionos-ornament': Cases.AppleVisionOrnament,
  'case-google-m3-rail-fab': Cases.GoogleNavigationRail,
  'case-google-gemini-composer': Cases.GoogleGeminiComposer,
  'case-google-workspace-share': Cases.GoogleWorkspaceShare,
  'case-google-m3-segmented': Cases.GoogleSegmentedFilters,
  'case-google-ai-overview': Cases.GoogleAiOverview,
  'case-openai-chatgpt-composer': Cases.OpenAiChatComposer,
  'case-openai-reasoning-trace': Cases.OpenAiReasoningTrace,
  'case-openai-playground': Cases.OpenAiPlayground,
  'case-openai-usage-meter': Cases.OpenAiUsageMeter,
  'case-openai-codex-task': Cases.OpenAiCodexTask,
  'case-aws-flashbar': Cases.AwsFlashbar,
  'case-aws-keyvalue-summary': Cases.AwsKeyValueSummary,
  'case-aws-ec2-table': Cases.AwsEc2Table,
  'case-aws-sidenav-breadcrumb': Cases.AwsNavigationBreadcrumb,
  'case-aws-iam-policy-toggle': Cases.AwsIamPolicy,
  'case-tencent-tdesign-toolbar': Cases.TencentTDesignToolbar,
  'case-tencent-approval-stepper': Cases.TencentApprovalStepper,
  'case-tencent-weui-actionsheet': Cases.TencentWeUiActionSheet,
  'case-tencent-wechat-capsule': Cases.TencentWechatCapsule,
  'case-tencent-cloud-monitor': Cases.TencentCloudMonitor,
  'case-linear-issue-row': Cases.LinearIssueRow,
  'case-linear-view-filter': Cases.LinearViewFilter,
  'case-vercel-deployment-card': Cases.VercelDeploymentCard,
  'case-vercel-edge-regions': Cases.VercelEdgeRegions,
  'case-vercel-geist-cli': Cases.VercelGeistCli,
} satisfies Record<CaseSlug, ComponentType>

export const BIGTECH_AUTHENTIC_DEMO_MAP: Record<string, ComponentType> = demos
