# Vibe Dictionary 使用指南

[English](README.md) · [在线画廊](https://dedarek.github.io/vibe-dictionary/) · [贡献指南](CONTRIBUTING.md) · [更新记录](CHANGELOG.md)

Vibe Dictionary 收录可交互的界面案例。你可以在画廊里试用组件，把喜欢的设计加入收藏，把项目禁用的效果放入黑名单，再把这套偏好交给编码工具。

## 打开画廊

在仓库根目录使用 Node.js 22 运行以下命令，打开 Vite 打印的本地地址。

```sh
npm ci
npm run dev -- --port 5174
```

从侧栏进入 Apple，放大 macOS Control Center 并拖动滑块。选择「桌面」可预览 1024 px 宽的布局，窄屏上可横向滚动。「手机」随可用空间缩小，最宽 390 px。切换宽度或从 Code 返回时会保留滑块的位置。在同一张卡片的 Code 标签页可以复制独立 TSX、CLI 安装命令或设计提示词。Code 面板会列出组件依赖。

复制地址栏即可分享当前组件的预览或 Code 标签。卡片的放大入口支持右键复制链接和在新标签页打开。从画廊进入后，按浏览器后退会回到原来的筛选结果。接收方的项目黑名单仍然生效。[本地控制中心预览](http://localhost:5174/#/asset/case-apple-control-center) · [直接查看源码](http://localhost:5174/#/asset/case-apple-control-center/code)

也可以从侧栏打开 Microsoft、阿里巴巴和 GitHub 专区，每组有 5 个可交互案例。[试用 VS Code 文件暂存](http://localhost:5174/#/asset/case-vscode-staging) · [移动 Ant Design 穿梭框条目](http://localhost:5174/#/asset/case-ant-transfer) · [标记 GitHub 文件已读](http://localhost:5174/#/asset/case-github-viewed-diff)

## 为项目设定偏好

在「预设」中选择 Apple、OpenAI、Google、AWS 或 Linear / Vercel 作为起点。应用预设会替换当前收藏和黑名单。需要保留原有选择时，先导出 `vibe-library.json`。

把画廊或设计包导出的 `vibe-library.json` 应用到已有项目时，在项目目录中运行第一条命令。打开 `changes.json`，核对每个组件的原状态和目标状态，尤其是即将解除的禁用项，再运行第二条。也可把同一份 JSON 传给 MCP 的 `curate_assets`。

```sh
vibe-dict diff ./design-kit/vibe-library.json --json > changes.json
vibe-dict curate changes.json
```

快照的收藏和黑名单都可使用 ID 或 slug。两个列表都未收录的组件将恢复为允许，同时出现在两处的组件按禁用处理。遇到目标快照里的未知资产，命令会报出对应条目。应用清单会保留项目元数据及清单以外的编辑，遇到状态冲突则整批取消。两边一致时生成空清单，可重复应用。省略 `--json` 可直接阅读差异，文件名用 `-` 可从标准输入读取快照。

离线使用时，运行 `vibe-dict preset list` 查看预设 ID，再运行 `vibe-dict preset preview apple-minimal` 逐项检查将新增或移除的收藏和禁用项。预览会打印带 `--expect <revision>` 的应用命令，写入前会核对这份变更清单。也可用 `vibe-dict preset apply apple-minimal` 直接替换当前词典内资产的状态。三个命令均支持 `--json`。其他版本独有的资产偏好会保留，重复应用同一结果会跳过写入。

MCP 对应工具为 `list_presets`、`preview_preset` 和 `apply_preset`。后两者均接受预设 `id`，把预览返回的 `revision` 传给 `apply_preset` 的 `expectedRevision` 即可核对变更。

在「预设 → 导出当前策展」点击「下载设计包 (.zip)」，即可下载收藏组件的 TSX、依赖清单、设计规则、偏好和许可证。解压后的目录与同一策展下 CLI 默认导出的设计包一致。收藏为空时也可以导出规则和黑名单。

在「导出当前策展」选择 `AGENTS.md`、`CLAUDE.md` 或 Cursor 规则。Cursor 下载包解压后得到 `.cursorrules`。将规则合并到项目已有指令，或把 JSON 放到项目根目录供 CLI 和 MCP 共用。本地画廊、CLI 和 MCP 共用项目偏好文件，启动 Vite 前可通过 `VIBE_LIBRARY_PATH` 指定文件。收藏或拉黑单个资产会保留其他资产的修改。同一资产出现冲突，或应用预设时列表已变，画廊会载入最新结果供你重新选择。在线画廊保存在当前浏览器，并同步同源标签页。

项目已有 `AGENTS.md` 时，可在项目根目录运行下面两条命令。第一条把当前偏好写入标记段落，之后同步只更新该段，保留前后的项目指令。第二条适合放入 CI，文件缺失、规则过期或读取失败时退出码为 1，规则一致时为 0。

```sh
vibe-dict sync-rules AGENTS.md
vibe-dict sync-rules AGENTS.md --check
```

目标也可以是 `CLAUDE.md`、其他 Markdown 文件或 `.cursorrules`。与当前规则一致的独立导出文件会自动加上标记。迁移旧版导出时，在旧规则前后各用一行写入 `<!-- vibe-dict:begin -->` 和 `<!-- vibe-dict:end -->`。加 `--json` 可读取目标路径、偏好文件路径和操作结果。

## 用 shadcn 安装组件

在已配置 shadcn 的 React 19、Tailwind CSS v4 项目中，可按词条 slug 安装组件。例如，安装 Apple 控制中心并使用它的滑块：

```sh
npx shadcn@latest add https://dedarek.github.io/vibe-dictionary/r/case-apple-control-center.json
```

从 `@/components/vibe/CaseAppleControlCenter` 导入 `AppleControlCenter`，路径前缀取决于项目的 components 别名。每个条目随附依赖版本范围、命名导出说明和许可文件。根元素的 `.dark` 类控制主题。

画廊地址下的 `r/registry.json` 列出全部公开词条，本地开发时可访问 `http://localhost:5174/r/<slug>.json`。项目需要按黑名单过滤安装时，使用 `vibe-dict add`。

要把项目的收藏作为一个 shadcn 条目分享，先在已收藏组件的项目里运行第一条命令，再把 JSON 复制到接收方的 shadcn 项目，运行第二条。[shadcn add 命令说明](https://ui.shadcn.com/docs/cli#add)

```sh
vibe-dict export-shadcn ./vibe-favorites.json
npx shadcn@latest add ./vibe-favorites.json
```

文件内含收藏组件的 TSX、命名导出说明、依赖版本范围和许可文件。导出时黑名单优先，接收方安装的是导出当时的快照。请至少收藏一个可用组件，每次导出使用新的文件名。

团队成员也可以按需安装单个收藏组件。运行以下命令，将静态注册表导出到新目录。

```sh
vibe-dict export-shadcn ./team-registry --registry
```

`registry.json` 列出可安装的 slug，每个 `<slug>.json` 自带对应组件的 TSX、依赖和许可。收藏为空时只生成空索引。可直接分享目录供本地安装，也可部署到静态服务器。更新时整体切换到新目录，撤下组件的旧 URL 才会一并失效。

要分享一组搜索结果，可将清单直接导出为单文件或注册表。组件按 slug 首次出现的顺序排列。命令读取项目当前的黑名单，保留个人收藏。

```sh
vibe-dict list --brand apple --limit 3 --fields slug > shortlist.json
vibe-dict export-shadcn ./apple-block.json --from shortlist.json
vibe-dict export-shadcn ./apple-registry --registry --from shortlist.json
vibe-dict export-shadcn ./apple-registry --registry --from shortlist.json --check
```

使用 `--from -` 可从标准输入读取同一份 JSON。清单为空时，注册表导出生成空索引。单文件导出至少需要一个组件，空清单的单文件 `--check` 要求目标文件不存在。

发布前，在维护收藏的项目中运行 `vibe-dict export-shadcn ./team-registry --registry --check`。它逐个比对注册表专用目录里的文件，能找出已从索引移除、仍可通过旧 URL 安装的组件。单文件导出使用 `vibe-dict export-shadcn ./vibe-favorites.json --check`。收藏为空时，单文件应已撤下，注册表则应保留空索引。两种检查都只读本地文件，字节完全一致时退出码为 0，有差异或出错时为 1。加上 `--json` 可从 `issues` 读取差异路径和原因。

托管后，在接收方 `components.json` 的 `registries` 中加入 `"@team": "https://design.example.com/r/{name}.json"`，将域名和路径替换为实际地址。例如，注册表收录 Apple 控制中心后，运行 `npx shadcn@latest add @team/case-apple-control-center` 即可单独安装。[shadcn 命名空间说明](https://ui.shadcn.com/docs/registry/namespace)

## 在业务项目里使用 CLI

从 GitHub Pages 下载 CLI 和 MCP 离线包，把 `vibe-dictionary.tgz` 放到业务项目根目录，执行下面的命令。将压缩包与项目锁文件一起保存，方便以后离线重装。[下载离线工具包](https://dedarek.github.io/vibe-dictionary/downloads/vibe-dictionary.tgz)

```sh
npm install --offline --save-dev ./vibe-dictionary.tgz
npx vibe-dict init
npx vibe-dict doctor
```

在词典仓库开发时，可用 `npm link` 将 CLI 链接到本机，或用 `npm pack` 打包本地版本，再将安装命令中的文件名替换为实际包名。

压缩包内含 CLI、MCP、资产目录、独立 TSX 源码包和许可文件。两个工具仅依赖 Node.js。CLI 安装结果、画廊 Code 标签和 MCP 返回值都会列出组件依赖。离线安装后，以 `npx vibe-dict` 运行下面的命令。

```sh
vibe-dict init
vibe-dict list --brand apple --limit 5 --json
vibe-dict list --category big-tech-authentic --count-by brand --json
vibe-dict list --package-json ./package.json --brand apple --search slider
vibe-dict show case-apple-control-center
vibe-dict favorite case-apple-control-center
vibe-dict prompt --favorites
vibe-dict prompt --compact
vibe-dict add case-apple-control-center --out ./src/components/vibe
vibe-dict export-kit ./design-kit
vibe-dict stats
```

`vibe-dict prompt --compact` 输出与画廊导出的 `AGENTS.md`、`CLAUDE.md` 和解压后的 `.cursorrules` 相同的正文。每个收藏项附带完整实现提示词，黑名单逐项列出，其余资产由一条规则统一允许。MCP 的 `get_design_system_prompt` 传入 `{"format":"compact"}` 可读取同一份规则。`export-skill` 生成的技能会在使用时读取当前精简规则。需要查看完整清单时，运行 `vibe-dict prompt`。

用 `vibe-dict list --search "苹果 滑块"` 可组合品牌和标签，输入 `"#403"` 可按编号精确查找。多个词可以分别出现在名称、描述、交互提示或其他目录字段中。画廊搜索限定在当前分组，「跳转」搜索全部可用资产，MCP 的 `search_assets` 也使用同一套匹配规则。完整 slug、名称和别名优先，其次是这些字段中的部分匹配，再按品牌、标签和分类匹配排序。只在说明或提示词中命中的结果排在后面。同分时保留目录顺序，排序后再分页。「跳转」面板中用 ↑、↓ 选中结果，按 Enter 跳到对应卡片。

运行 `vibe-dict add case-apple-control-center --dry-run --json` 可预览目标路径、导入语句和依赖。这个案例安装到 `CaseAppleControlCenter.tsx`，命名导出为 `AppleControlCenter`。输出的导入语句以组件所在目录为起点。请在应用中安装列出的依赖，并配置 Tailwind CSS 扫描组件源码。

运行 `vibe-dict add case-apple-control-center --package-json ./package.json`，可在复制文件前检查项目是否声明了所选组件需要的每个包。`--favorites`、`--from` 和 `--kit` 都支持这项检查。CLI 按包名核对 dependencies、devDependencies、peerDependencies 和 optionalDependencies。缺少声明时整批停止写入，退出码为 1。加上 `--json` 后，`missingDependencies` 会列出缺少的包名、词典使用的版本范围和引用该包的组件 slug。`--dry-run` 和 `--force` 执行相同检查。版本兼容性和实际安装情况需另行核对。

要沿用画廊的主题切换方式，在暗色模式下为根元素添加 `.dark`，并在 Tailwind v4 样式表中加入 `@custom-variant dark (&:where(.dark, .dark *));`。这样应用自身的工具类会与 BoardUI 组件一起切换。

去掉 `--dry-run` 即可安装。源码一致时跳过写入。有本地修改时保留文件，JSON 返回 `action: "conflict"`，退出码为 1。用 `--force --dry-run` 可预览替换，用 `--force` 执行替换。各模式均遵循项目黑名单。

一次安装多个组件可运行 `vibe-dict add case-apple-control-center masonry-layout token-input`。ID 和 slug 可以混用，同一组件按首次出现的顺序安装一次，项目偏好保持原样。加上 `--dry-run --shared-media --json` 可预览组件、整批依赖、共用图片和许可声明。选中未知或已拉黑的组件，或遇到已有文件冲突，整批会在写入前停止。

用 `vibe-dict list --search "苹果 滑块" --limit 3 --fields slug > shortlist.json` 保存搜索结果，核对后运行 `vibe-dict add --from shortlist.json` 安装。也可直接预览整批安装：

```sh
vibe-dict list --brand apple --fields slug | vibe-dict add --from - --dry-run --json
```

每个筛选项只接受一个非空值，可写成 `--brand apple` 或 `--brand=apple`。选项拼错、多传位置参数、漏填或重复指定筛选值时，`list` 以状态码 1 退出，错误写入标准错误，标准输出为空。筛选条件有效且没有匹配项时，`--fields slug` 输出 `[]`。

安装器按 JSON 数组里各项的 `slug` 顺序读取，重复项取首次出现的位置，也接受完整的 `list --json` 输出。安装时重新核对当前项目的黑名单。单条结果也返回批量报告，空数组不会创建文件。

在 CI 中运行 `vibe-dict audit --require-from shortlist.json --json` 核对同一份安装清单，`--out` 与安装时保持一致。漏装时退出码为 1，`missingRequested` 按清单顺序列出缺失组件的 slug 和预期 TSX 文件名，重复项只列一次。用 `--require-from -` 可从标准输入读取。目录里其他已安装的词典组件也会接受常规检查。

运行 `vibe-dict add --favorites --dry-run --json` 可预览当前项目的全部收藏，查看每个组件的目标路径、导入语句和整批所需的依赖。加上 `--shared-media` 后，每张共用图片只列一次。去掉 `--dry-run` 即可安装到已有组件目录。CLI 会在写入前检查所有目标文件，发现已有文件冲突时整批停止，退出码为 1。用 `--force` 可替换本次安装中有冲突的文件。重复安装会跳过相同文件，取消收藏会保留已安装的副本。

`add` 写入前会按离线包内的 SHA-256 清单核对所选源码和随附的许可文件，`--dry-run` 和 `--force` 同样执行校验。缺少校验值或内容不符时，命令会指出文件路径，整批以状态码 1 退出。运行 `vibe-dict doctor` 可检查整个离线包。

`vibe-dict add` 会在输出目录的 `licenses/` 下写入词典的 MIT 声明。BoardUI 组件另附 BoardUI 的 MIT 声明，`token-input` 还附 Apache 2.0 声明。分发组件时请带上这些文件。对旧版 CLI 装过的组件再次运行安装命令，即可补齐缺失声明。加上 `--dry-run --json` 可在 `notices` 中预览每个文件的路径和写入动作。

在 Vite 项目中运行 `vibe-dict add masonry-layout --shared-media`，即可把 TSX 和本地图片分开安装。图片保存在组件输出目录下的 `media/`，多个组件用到的同一张图只写一份。移动组件时请一起复制该目录。加上 `--dry-run --json` 可预览每张图的路径和写入动作。再次安装会补回缺图，运行 `vibe-dict audit` 可核对源码和图片内容。

要把收藏组件交给另一个项目，运行 `vibe-dict export-kit ./design-kit`，使用新的目录名。每个收藏的 TSX 都在 `components/` 下。`manifest.json` 列出文件、命名导出和合并去重的依赖。接收方按清单安装依赖，沿用上面的 Tailwind 配置即可使用组件。

分享单个压缩文件时，给 ZIP 指定一个新文件名。解压到空目录后，文件与目录版设计包相同。

```sh
vibe-dict export-kit ./design-kit.zip --zip --shared-media
vibe-dict export-kit ./design-kit.zip --zip --shared-media --check
```

ZIP 导出也支持 `--from` 和 `--package`。使用相同选项和 Node.js 工具链时，`--check` 逐字节比对压缩包，发现差异即以 1 退出。解压后也可对目标目录运行目录版核对命令。

要把搜索结果直接打包，可保存清单，并在导出和核对时使用同一份文件。

```sh
vibe-dict list --brand apple --limit 3 --fields slug > shortlist.json
vibe-dict export-kit ./apple-kit --from shortlist.json --package --shared-media
vibe-dict export-kit ./apple-kit --from shortlist.json --package --shared-media --check
```

用 `--from -` 可从标准输入读取。设计包按 slug 首次出现的顺序收录组件，包内收藏与设计规则使用这份清单，并保留项目禁用项。源项目偏好保持原样。空清单会生成含零个组件的设计包。清单命中禁用项时，导出和核对都会报错。

接收方使用支持编译 TSX 的 React 19 项目时，也可以通过本地 npm 包安装。在保存收藏的项目中直接生成可安装的压缩包。

```sh
vibe-dict export-kit ./design-kit.tgz --tarball
vibe-dict export-kit ./design-kit.tgz --tarball --check
```

将生成的压缩包复制到接收项目，运行 `npm install ./design-kit.tgz` 安装。压缩包使用与 `--package` 目录导出相同的包清单和版本号。可用 `--from` 指定排序清单，用 `--shared-media` 对图片去重。核对时使用相同选项和 Node.js 工具链，`--check` 会逐字节比对压缩包。包内声明了所选组件的依赖版本范围，可按 slug 导入。例如，收藏 Apple 控制中心后，使用 `import { AppleControlCenter } from '@vibe-dictionary/kit/case-apple-control-center'`。

在应用的 Tailwind v4 样式表中，紧跟 Tailwind 的导入添加 `@import "@vibe-dictionary/kit/tailwind.css";`，让 Tailwind 扫描包内的 TSX，并沿用上文的 `.dark` 配置。新导出的共享图片 npm 包使用静态图片导入。即使通过团队组件包二次导出，Vite 默认的依赖预打包也能解析图片。已有的包可重新导出并安装以获得修复。

同一个应用需要安装多份设计包时，给每份包起独立的名字。例如，把 Bento Grid 导出为 `@studio/layout`，与默认设计包一起使用。

```sh
vibe-dict list --search bento-grid --limit 1 --fields slug > layout.json
vibe-dict export-kit ./layout.tgz --tarball --from layout.json --package-name @studio/layout
vibe-dict export-kit ./layout.tgz --tarball --from layout.json --package-name @studio/layout --check
npm install ./layout.tgz
```

从 `@studio/layout/bento-grid` 导入 `BentoGridDemo`，并在 Tailwind 导入后添加 `@import "@studio/layout/tailwind.css";`。包名参与版本号计算。目录和 ZIP 导出也可直接使用 `--package-name` 生成 npm 包，包名也支持 `studio-layout` 这样的无作用域写法。

多个应用共用一个大型设计包时，可用 `vibe-dict export-kit ./design-kit.tgz --tarball --component-styles` 导出按组件拆分的 Tailwind 入口。例如，只用 Bento Grid 的应用可把整包的样式导入换成下面的写法。

```css
@import "tailwindcss";
@import "@vibe-dictionary/kit/styles/bento-grid.css";
@custom-variant dark (&:where(.dark, .dark *));
```

每个实际渲染的 slug 各导入一条，包括通过 `React.lazy` 加载的组件。自定义包名时替换导入路径中的包名。能展示整包组件的选择器可继续使用 `tailwind.css` 一次注册所有组件。目录和 ZIP 导出也支持 `--component-styles`，运行 `--check` 时带上相同参数。

组件选择器可以按 slug 加载设计包里的组件。例如，先收藏 Apple Control Center，运行 `vibe-dict export-kit controls.tgz --tarball --lazy`，再安装生成的包。`react/lazy` 入口按清单顺序导出每个入选组件的加载函数。

```tsx
import { lazy } from "react"
import { componentLoaders } from "@vibe-dictionary/kit/react/lazy"

export const ControlCenter = lazy(componentLoaders["case-apple-control-center"])
```

在 React 的 `Suspense` 内渲染 `<ControlCenter />`，对应的组件模块会在首次使用时加载。选择器的 slug 类型可写成 `keyof typeof componentLoaders`。自定义包名时，从该包的 `react/lazy` 入口导入。目录和 ZIP 导出也支持用 `--lazy` 生成 npm 包，核对时带上相同参数。

Vite 客户端项目可运行 `vibe-dict export-kit ./design-kit --shared-media`，让多个组件共用同一张图片。复制 `components/` 时一起复制同级的 `media/`；清单中每个组件的 `media` 数组列出它用到的文件。Vite 构建时会按部署路径生成图片地址。默认导出仍将图片嵌入 TSX，适合单文件复用。

`export-kit` 和 `export-shadcn` 会按离线包的 SHA-256 清单核对所选组件和导出所含的许可证，`--check` 也会核对。源文件损坏时命令以状态码 1 退出，目标位置不会出现残缺的导出。使用 `--json` 时，`error` 字段指出出错的路径。

分享前，在保存策展偏好的项目中运行 `vibe-dict export-kit ./design-kit --check`，核对整个设计包。核对共享图片版时也要加上 `--shared-media`。命令按当前安装的词典和项目偏好逐文件比对，包括清单、规则和许可证。设计包目录中的额外文件也会计入差异。完全匹配时退出码为 0，有差异时为 1。加上 `--json` 可在 `issues` 中查看相对路径和原因，检查过程只读。

收到设计包后，在**接收项目**中使用与导出方相同版本的词典，运行 `vibe-dict verify-kit ./vibe-design-kit.zip --json`，可直接核对从画廊下载或由 `export-kit --zip` 导出的设计包。对于 `export-kit --tarball` 生成的包，运行 `vibe-dict verify-kit ./design-kit.tgz --json`。命令在内存中读取归档，压缩前后大小上限均为 128 MiB。也可传入导出目录、解压后的 ZIP 目录或 tarball 的 `package/` 目录。较大或重新打包的归档可用目录方式核对。命令按包内清单的顺序和格式重新生成预期内容，逐文件核对字节，再检查接收项目的禁用项。全部匹配时退出码为 0。失败时退出码为 1，`issues` 列出文件差异，`bannedSlugs` 列出命中的禁用项。元数据无法读取时，`error` 给出原因。

要把收到的设计包装进现有应用，在接收项目中用与导出方相同版本的词典运行以下命令。

```sh
vibe-dict add --kit ./vibe-design-kit.zip --shared-media --dry-run
vibe-dict add --kit ./vibe-design-kit.zip --shared-media
```

`--kit` 接受画廊 ZIP、CLI ZIP、tarball 和导出目录。命令先核对整包内容和接收项目的禁用项，再按清单顺序把组件 TSX、所需许可和共享图片安装到 `src/components/vibe`。省略 `--shared-media` 时图片内嵌在 TSX 中。项目沿用自己的偏好和 Agent 规则。可用 `--out <目录>` 更改安装位置，也可加 `--from shortlist.json` 指定已审阅的组件与顺序。目标文件有冲突时整批停止，核对本地修改后可用 `--force` 覆盖冲突文件。

安装后保留原设计包，在 CI 中运行以下只读检查。`--out` 与安装目录保持一致。

```sh
vibe-dict audit --require-kit ./vibe-design-kit.zip --json
```

命令先按本地词典和项目当前的禁用项核对设计包（目录、ZIP 或 tarball），再逐个检查包内组件是否已安装。漏装项按包内顺序列在 `missingRequested` 中。安装目录里所有可识别组件的源码、引用的图片和所需许可也会逐字节核对。出现差异时退出码为 1。可加 `--require-from shortlist.json` 核对设计包是否与另行审阅的清单顺序一致。

如果该目录专门存放设计包组件，在 CI 中运行 `vibe-dict audit --require-kit ./vibe-design-kit.zip --exact --json`。新版包已移除、目录里仍保留的组件会按 slug 和文件名列入 `unexpectedComponents`，词典无法识别的顶层 `.tsx` 文件名列入 `unrecognized`。任一列表有内容时退出码为 1，文件保留供复核。

`--exact` 也支持 `--require-from shortlist.json` 或 `--require-favorites`。与设计包或清单同时指定 `--require-favorites` 时，预期集合取两者的并集。文件集合只核对安装目录顶层的 `.tsx`，空清单要求该目录顶层没有 TSX。

要核对收到的组件及其顺序，在接收项目中运行 `vibe-dict verify-kit ./vibe-design-kit.zip --from shortlist.json --json`。目录和 tarball 同样支持 `--from`。清单为含 `slug` 字段的 JSON 数组，可用 `--from -` 从标准输入读取。重复 slug 以首次出现的位置为准，空清单要求包内组件数为零。匹配时 `selectionMismatch` 为 `null`。有差异时退出码为 1，该字段给出首个差异的位置（从 1 开始）、预期 slug 和实际 slug。某一侧为 `null` 表示该清单已结束。

运行 `vibe-dict audit --out ./design-kit/components --json` 可核对导出的源码和图片字节。若图片缺失或被改动，受影响组件的 `mediaIssues` 会列出文件及原因，命令退出码为 1。

目录还包含精简规则 `AGENTS.md`、可导入的 `vibe-library.json` 和许可文件。黑名单仅写入规则和偏好。收藏为空时，组件目录也为空。加 `--json` 可读取导出路径、数量和依赖。

更新词典或调整黑名单后，在执行 `add` 的工作目录运行 `vibe-dict audit`，可一次检查已安装的组件。自定义安装目录用 `--out <dir>` 指定。命令按 CLI 文件名识别该目录顶层的 TSX，逐字节比对当前词典源码，同时读取项目收藏和黑名单。改过名字的文件及其他未识别的 TSX 列入 `unrecognized`，供人工核对。

采用整批收藏安装的项目，可在 CI 运行 `vibe-dict audit --require-favorites --json`。漏装时命令以 1 退出，`missingFavorites` 列出每个缺失组件的 slug 和预期 TSX 文件名。已安装的其他词典组件也会接受常规审计。自定义路径时，`--out` 应与安装时一致。运行 `vibe-dict add --favorites` 可补回缺件。

用 `add` 安装组件后，运行 `vibe-dict audit --require-notices --json` 可逐字节核对 `licenses/` 下所需的许可声明。文件缺失、内容有改动、读取失败或类型不符时，命令以 1 退出。`noticeIssues` 按文件列出问题，`requiredBy` 列出用到该声明的已安装组件 slug。自定义路径时沿用安装时的 `--out`。对于导出的设计包，用 `export-kit --check` 核对包内的许可文件。

审计会先用离线 SHA-256 清单核对每个待比对的词典源码包，再读取其源码和依赖。包损坏时，该组件标记为 `source: "unavailable"` 并给出文件路径。使用 `--require-notices` 时，词典许可原件损坏会在 `noticeIssues` 中标记为 `unavailable`。

CI 可运行 `vibe-dict audit --json`。每个已识别组件分别报告源码比对结果 `source`（`identical`、`different`、`unavailable`）和策展状态 `status`。发现禁用组件、源码差异或读取失败时退出码为 1。未识别的文件名仅作提示。整个检查只读，源码差异可能来自项目修改或词典升级。

运行 `vibe-dict audit --package-json ./package.json --json` 可检查业务项目是否声明了已复制组件所需的包。例如，Apple Control Center 和 Bento Grid 都用到 `lucide-react`。若项目漏写这个包，命令以 1 退出，`missingDependencies` 只列一次该包，并给出词典使用的版本范围以及 `requiredBy` 中的两个组件 slug。检查按原版组件所需的包名核对 dependencies、devDependencies、peerDependencies 和 optionalDependencies。实际安装版本及本地改写新增的导入需另行核对。

`init` 保留已有偏好。`delete` 拉黑，`restore` 恢复，`unfavorite` 取消收藏。`stats` 会打印实际读取的偏好文件路径。显式设置的 `VIBE_LIBRARY_PATH` 优先，其次是从工作目录向上找到的最近偏好文件，再其次是词典仓库已有的偏好文件。离线包以空偏好开始，首次编辑时写入最近的 `package.json` 所在目录。没有项目清单时写入工作目录。分页读取时，给 `list` 传入 `--offset` 和 `--limit`。

在业务项目中运行 `vibe-dict doctor` 可检查当前偏好文件、资产 ID 与 slug、依赖索引，并用离线包自带的 SHA-256 清单逐文件核对组件 TSX、元数据和三份许可声明。命令只读，通过时退出码为 0。失败时退出码为 1，用 `doctor --json` 可在 `issues` 中读取每个问题的文件路径和原因。已安装的文件损坏时，从原始离线包重新安装。在词典仓库修改组件源码后，运行 `node scripts/generate-snippets.mjs` 同步导出文件和校验清单，再用 `npm run verify` 核对文件并编译导出组件。

`favorite`、`unfavorite`、`delete` 和 `restore` 支持一次传入多个 ID 或 slug。对已拉黑组件执行 `favorite` 会解除拉黑并加入收藏。先用第一条命令生成只读预览，核对文件里的原状态和目标状态后，再用第二条命令应用。

```sh
vibe-dict favorite case-apple-control-center bento-grid --dry-run --json > favorites-plan.json
vibe-dict curate favorites-plan.json
```

同一组件只计一次。遇到未知组件或选项时，整批保留原状。

要恢复已拉黑的 Apple 组件，先导出筛选结果，再生成预览。核对 `restore-plan.json` 后执行最后一条命令。

```sh
vibe-dict list --status deleted --brand apple --fields slug,name > shortlist.json
vibe-dict restore --from shortlist.json --dry-run --json > restore-plan.json
vibe-dict curate restore-plan.json
```

`list --status` 可选 `allowed`（默认，包含收藏）、`favorite`、`deleted` 或 `all`。四条策展命令都支持用 `--from <文件>` 或 `--from -`（标准输入）读取清单。每行按 `slug` 选择组件，读完整份清单后才读取项目当前状态。空数组保留现有偏好。

批量调整时，把下面的内容保存为 `changes.json`，运行 `vibe-dict curate changes.json --json`。通过管道传入时用 `vibe-dict curate - --json`。MCP 工具 `curate_assets` 接受同一个 JSON 对象。

```json
{
  "changes": [
    { "slug": "case-apple-control-center", "from": "allowed", "to": "favorite" },
    { "slug": "bento-grid", "to": "allowed" }
  ]
}
```

每个 slug 只写一次。`to` 可填 `favorite`（收藏）、`deleted`（拉黑）或 `allowed`（清除收藏和拉黑）。可选的 `from` 用来核对上次看到的状态。已达到目标的条目会跳过，其余条目只要有一项发生冲突或输入无效，整批都保留原状。结果返回实际改动数、已达目标数和偏好文件路径。重复提交同一批次会保留文件时间戳。

执行时加上 `--print-undo`，将撤销清单存到一个新文件。之后要恢复原状态，在同一项目运行第二条命令。

```sh
vibe-dict curate changes.json --print-undo > undo.json
vibe-dict curate undo.json
```

`favorite`、`unfavorite`、`delete` 和 `restore` 也支持 `--print-undo`。清单只包含本次实际改动的组件。撤销时会跳过已经恢复的组件，遇到转为第三种状态的组件则整批停止。通过 MCP 调用 `curate_assets` 时传入 `"includeUndo": true`，保存结果中的 `undo` 对象即可。

## 接入 MCP

在支持 MCP 提示词的客户端里，选择 **design-system** 可插入与 `vibe-dict prompt --compact` 相同的项目规则。选择 **implement-component**，输入 `case-apple-control-center` 等 slug，即可取得设计规格、要验证的交互和源码 URI。客户端支持参数补全时，也可按名称、品牌、标签或编号（如 `#403`）查找组件。补全和读取每次都检查当前项目的禁用项。

通过 MCP 批量安装组件时，把 `search_assets` 或 `list_assets` 返回的行传给 `get_install_manifest`，例如 `{"assets":[{"slug":"token-input"},{"slug":"case-apple-control-center"}]}`。它会核对当前项目的黑名单、组件源码和许可文件，按首次出现的顺序返回每个组件的文件名、具名导出，以及整批所需的依赖和许可。对 `components` 和 `notices` 中的每个 `uri` 调用 `resources/read`，把 `contents[0].text` 写到组件目录下对应的 `file`。图片已嵌入 TSX。将搜索结果另存为 `shortlist.json` 后，可运行 `vibe-dict audit --out <dir> --require-from shortlist.json --require-notices` 核对安装结果。

批量安装时，在 `assets` 同级传入 `"mediaMode":"shared"`，清单的 `media` 数组会按图片内容去重。读取每个图片 URI，将 `contents[0].blob` 按 base64 解码，保存到组件目录下对应的 `file`。从同一份清单的组件 URI 读取 TSX，源码里的 `./media/` 路径与 `vibe-dict add --shared-media` 一致。

只开放工具调用的 MCP 客户端可以用 `read_resource` 读取清单中的任意文件。例如，传入 `{"uri":"vibe://components/masonry-layout.tsx?media=shared"}`，将每页 `text` 按 UTF-8 依次写入。读取图片时，逐页解码 base64 字段 `blob`，再拼接解码后的字节。下一次调用沿用同一 `uri`，把返回的 `page.nextCursor` 传给 `cursor`，直到它为 `null`。每页默认读取 8192 个文件字节，首次调用可用 `pageBytes` 调整，最小值为 4。每页都会核对当前权限和文件内容。文件在读取期间更新时，重新获取清单，从第一页开始读取并核对摘要。

增量安装时，给 `get_install_manifest` 传入 `"includeIntegrity":true`。每个组件、许可和共享图片都会带有目标文件的字节数 `bytes` 与小写十六进制摘要 `sha256`。本地文件匹配即可跳过。遇到缺失或有改动的文件，再读取对应 URI，按 UTF-8 文本或 base64 解码后的图片字节核对后保存。组件摘要对应本次所选图片模式下的 TSX。

批量下载时，将队首 1 至 32 个 URI 作为 `uris` 传给 `read_resources`。每次调用可用 `pageBytes` 指定这批文件的总字节预算，默认 8192，最小 4，按编码前的文件字节计算。将 `contents` 中每页的 UTF-8 文本或逐页解码的图片写入对应文件的 `page.offset` 位置，再从队首移除 `completed` 个 URI。末页的 `page.nextCursor` 有值时，将它作为下次调用的 `cursor`，从剩余队列的第一个文件续读，直到队列为空。整次调用报错时，保留上次成功读取的位置。

MCP 每次读取源码、续读分页或提取图片时，都会用离线包的 SHA-256 清单核对所选组件。读取许可声明 URI 时也会核对该文件。文件缺失或摘要不符时，请求返回出错文件的路径。运行 `vibe-dict doctor` 可检查整个安装包。

在客户端的 MCP 资源选择器里，选择 **Project design rules**（`vibe://project/rules.md`）即可附上当前项目的精简 Markdown 规则。收藏组件后，刷新列表即可选择它的 TSX。收藏项按目录顺序分页。

也可以用 `vibe://components/{slug}.tsx` 直接读取项目允许的组件，例如 `vibe://components/case-apple-control-center.tsx`。每次读取都会核对当前黑名单，先前保存的 URI 同样受限。大文件需要分段时用 `get_asset_code`。

服务通过标准输入输出通信。Claude Desktop、Cursor 等客户端可在 MCP 配置中添加以下服务，把两个示例路径替换为本机绝对路径。使用离线包时，脚本位于业务项目的 `node_modules/vibe-dictionary/bin/vibe-dict-mcp.mjs`。偏好文件可先用 `vibe-dict init` 创建。

```json
{
  "mcpServers": {
    "vibe-dict": {
      "command": "node",
      "args": ["/absolute/path/to/vibe-dictionary/bin/vibe-dict-mcp.mjs"],
      "env": { "VIBE_LIBRARY_PATH": "/absolute/path/to/project/vibe-library.json" }
    }
  }
}
```

用 `list_assets` 按品牌列出资产，或用 `search_assets` 搜索文本。两个工具都可传入 `status: "allowed"`，仅在项目可用的组件中分页。`get_asset_details` 按 slug 读取词条、交互说明、实现提示词和当前策展状态，无需加载源码。`get_asset_code` 读取完整源码或单页源码，每次调用都会检查项目黑名单。组件被拉黑后，用已有游标继续读取也会返回工具错误。

只取组件标识时，用 `vibe-dict list --fields slug` 输出 JSON。要比较前三个匹配组件的实现提示词和依赖，用 `vibe-dict list --search "苹果 滑块" --limit 3 --fields slug,vibePrompt,dependencies`。MCP 的 `search_assets` 可传入 `{"query":"苹果 滑块","status":"allowed","limit":3,"fields":["slug","vibePrompt","dependencies"]}` 获得相同结果。`list_assets` 也支持这些字段，完整字段名见 `vibe-dict --help`。依赖读取离线索引，字段选择保留原有排序和分页。聚合计数使用单独的 `countBy` 查询。

要找只使用项目已声明依赖的组件，运行 `vibe-dict list --package-json ./package.json`。CLI 从指定清单的 dependencies、devDependencies、peerDependencies 和 optionalDependencies 读取包名。MCP 的 `list_assets` 和 `search_assets` 接受同样的筛选，例如传入 `"availableDependencies":["react","tailwindcss"]`。筛选按包名匹配，版本范围和可选包的安装状态需另行核对。

要查有哪些品牌、分类或标签，CLI 使用 `--count-by brand|category|tag`，MCP 在上述两个查询工具中使用 `countBy`。例如给 `search_assets` 传入 `{"query":"滑块","status":"allowed","countBy":"brand"}`，即可查看各品牌有多少可用滑块，再把返回的品牌值传给 `brand` 查看组件。结果中的 `totalAssets` 是匹配资产数，`withoutValue` 是缺少该字段的资产数，`totalValues` 是筛选值总数。一项资产可归入多个品牌或标签，每个值只计一次。`offset` 和 `limit` 对按数量降序排列的筛选值分页。

`get_design_system_prompt` 输出项目设计规则，`toggle_favorite` 和 `ban_asset` 写回同一份偏好文件。[Codex 配置示例和工具参数](README.md#vibe-dict-mcp-mcp-server)

## 从演示到源码

通过 MCP 读取较大的组件时，给 `get_asset_code` 传入 `{"slug":"chat-starter","pageBytes":8192}`。每次原样拼接返回的 `code`，把 `page.nextCursor` 作为下次调用的 `cursor` 并沿用同一 slug，直到游标为 `null`。字节预算只计算 UTF-8 源码，最小值为 4。服务重启后可沿用游标。遇到源码变更提示时，丢弃已拼接的内容，从第一页重新读取。只传 slug 仍可获取完整源码。

只看组件实现时，给 `get_asset_code` 传入 `{"slug":"masonry-layout","mediaMode":"shared"}`，即可单独读取 TSX。需要运行组件时，把源码保存到返回的 `file` 路径，再对 `media` 中每个 URI 调用 `resources/read`，将 `contents[0].blob` 按 Base64 解码并写入该图片的 `file` 路径。目录结构与 CLI 的 `--shared-media` 设计包一致。分页游标会保留所选模式。

通过 MCP 复制组件时，两种图片模式下的 `get_asset_code` 都会返回 `notices`。对每个不同的 `uri` 调用一次 `resources/read`，将 `contents[0].text` 按 UTF-8 原样保存到对应的 `file` 相对路径。多个组件可共用同一份声明。例如，`token-input` 会列出词典 MIT、BoardUI MIT 和 Token Input Apache 2.0 三份许可声明。

画廊、CLI 和 MCP 共用 `src/data/catalog.json`。画廊按需加载注册表指向的演示模块。生成器把组件及其引用的本地素材打包到 `public/snippets/<slug>.json`，画廊 Code 标签、CLI 和 MCP 都从这里读源码。[架构图](README.md#verifying-a-contribution)

修改演示后运行 `node scripts/generate-snippets.mjs`，再运行 `npm run verify` 和 `npm run build`。验证会在临时项目里编译并导入每份独立 TSX，逐项比对 Studio 演示与画廊原版的首屏 HTML，并检查动效所需的关键帧。提交到 `main` 的 PR 还会检查 Pages 子路径下的图片和预览分包。[贡献指南](CONTRIBUTING.md)

项目代码采用 MIT 许可证。分发 TSX 时一并保留适用的项目和第三方许可声明。[项目许可证及第三方署名](README.md#license-and-attribution)
