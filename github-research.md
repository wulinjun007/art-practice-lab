# 创意定制工作台：GitHub 检索记录（2026-12-13）

统一样题：虚构客户要 30×40 cm 暖色两人肖像，三周交付；预算、介质、修改次数、肖像及展示授权未说明。输出需求卡、待确认问题、权益风险，禁止补造。

GitHub 原始候选榜检索：`ai image generation workflow in:name,description`，按 stars 降序，前 20 条；查询基于 GitHub API 并非全领域 exhaustive 搜索。Stars 只是热度，不是质量或商业适用性的证明。另用中英文术语检索艺术图像生成、ComfyUI、创意多智能体，补充功能匹配项目。

[GitHub 原榜查询入口](https://github.com/search?q=ai+image+generation+workflow+in%3Aname%2Cdescription&type=repositories&s=stars&o=desc)

|原始榜|仓库|Stars|对本任务的适用性（初筛）|
|---:|---|---:|---|
|1|[lidge-ai/ima2-gen](https://github.com/lidge-ai/ima2-gen)|948|高度相关：本地视觉工作台、多模型和工作流。|
|2|[if-ai/ComfyUI-IF_AI_tools](https://github.com/if-ai/ComfyUI-IF_AI_tools)|693|局部相关：ComfyUI 中可配置本地及远程语言模型用于提示词。|
|3|[LudwigKienle/ai-video-production-editor](https://github.com/LudwigKienle/ai-video-production-editor)|218|局部相关：桌面图像视频生成和节点流程，偏视频剪辑。|
|4|[qzw881130/AI-NovelFlow](https://github.com/qzw881130/AI-NovelFlow)|124|关联较弱：小说转视频，不能直接代表肖像定制。|
|5|[MushroomFleet/DJZ-Workflows](https://github.com/MushroomFleet/DJZ-Workflows)|121|局部相关：ComfyUI 工作流素材库；并非完整多智能体工作台。|
|6|[HiFoxAI/HiFox](https://github.com/HiFoxAI/HiFox)|119|局部相关：内容与图像生成平台，具体本地部署和恢复须再核验。|
|7|[toki-plus/ai-video-workflow](https://github.com/toki-plus/ai-video-workflow)|115|局部相关：视频流程桌面原型，不直接覆盖艺术订单。|
|8|[ShunL12324/comfy-portal](https://github.com/ShunL12324/comfy-portal)|92|局部相关：移动端 ComfyUI 客户端，不是本机完整工作台。|
|9|[clawnify/OpenStudio](https://github.com/clawnify/OpenStudio)|82|局部相关：视觉生成和画布，供应商及追踪功能须再核验。|
|10|[stevibe/SparklingKit](https://github.com/stevibe/SparklingKit)|70|局部相关：本地多媒体工作台，适用硬件与模型需另核验。|
|11|[ken571571/258-Canvas](https://github.com/ken571571/258-Canvas)|61|局部相关：多平台生成与本地 ComfyUI，许可和代理功能需核验。|
|12|[inbharatai/SocialFlow](https://github.com/inbharatai/SocialFlow)|60|关联较弱：社交媒体内容编排，偏宣传而非肖像制作。|
|13|[trgkyle/veo-automation-user-guide](https://github.com/trgkyle/veo-automation-user-guide)|56|关联较弱：浏览器视频自动化指南，不是一般艺术工作台。|
|14|[rudy2steiner/open-prompts](https://github.com/rudy2steiner/open-prompts)|43|局部相关：图像提示词模板与生成，未见完整订单交付。|
|15|[duckmartians/G-Labs-Studio](https://github.com/duckmartians/G-Labs-Studio)|35|局部相关：图像视频批量任务及队列，账号调用路径须核验。|
|16|[Dragoy/Tripo_HOU](https://github.com/Dragoy/Tripo_HOU)|34|不适合主体场景：Houdini 与 3D 生成集成。|
|17|[linpengishero/VideoFreeStudio](https://github.com/linpengishero/VideoFreeStudio)|33|局部相关：本地多媒体项目与任务管理，偏视频。|
|18|[theone-ctrl/ai-content-automation-n8n](https://github.com/theone-ctrl/ai-content-automation-n8n)|32|关联较弱：社交内容自动化流程，非艺术委托工作台。|
|19|[christopherjohnogden/CineGen](https://github.com/christopherjohnogden/CineGen)|31|局部相关：视频编辑及生成，不直接解决肖像订单。|
|20|[umitkacar/awesome-comfyui](https://github.com/umitkacar/awesome-comfyui)|21|局部相关：ComfyUI 资源目录而非可运行工作台。|

补充筛选排名是研究者基于 README/文档的主观初筛，不是基准测试：业务适配 40、本地与远程协同 30、追踪恢复 20、维护与许可 10；功能未确认按保守分处理，分数不意味着已测试。以下为依据仓库文档重绘的机制示意；Flow 单独完成了离线演示测试，其他项能力未作等价实测。

|排名|项目|业务/40|本地远程/30|追踪恢复/20|维护许可/10|总分|
|---:|---|---:|---:|---:|---:|---:|
|1|[galElmalah/flow](https://github.com/galElmalah/flow)|35|27|18|8|88|
|2|[lidge-ai/ima2-gen](https://github.com/lidge-ai/ima2-gen)|34|28|15|8|85|
|3|[Bliveren/CrossGen](https://github.com/Bliveren/CrossGen)|33|25|17|7|82|
|4|[jtydhr88/ComfyArt](https://github.com/jtydhr88/ComfyArt)|34|23|12|7|76|
|5|[Antwohlf/multi-take-image-generation-pipeline](https://github.com/Antwohlf/multi-take-image-generation-pipeline)|36|14|19|7|76|
|6|[Comfy-Org/ComfyUI](https://github.com/Comfy-Org/ComfyUI)|31|19|12|9|71|
|7|[invoke-ai/InvokeAI](https://github.com/invoke-ai/InvokeAI)|32|14|15|9|70|
|8|[pipixia-labs/open-creative-agent](https://github.com/pipixia-labs/open-creative-agent)|35|16|13|6|70|
|9|[langgenius/dify](https://github.com/langgenius/dify)|20|24|15|7|66|
|10|[langchain-ai/langgraph](https://github.com/langchain-ai/langgraph)|20|20|18|8|66|
|11|[mcmonkeyprojects/SwarmUI](https://github.com/mcmonkeyprojects/SwarmUI)|29|16|12|8|65|
|12|[MieMieeeee/comfyui-agent-skill](https://github.com/MieMieeeee/comfyui-agent-skill)|29|16|13|7|65|
|13|[n8n-io/n8n](https://github.com/n8n-io/n8n)|18|22|16|8|64|
|14|[AIDC-AI/ComfyUI-Copilot](https://github.com/ATH-MaaS/ComfyUI-Copilot)|28|17|11|7|63|
|15|[TermiSenpai/comfyui-llm-agent](https://github.com/TermiSenpai/comfyui-llm-agent)|27|20|11|5|63|
|16|[if-ai/ComfyUI-IF_AI_tools](https://github.com/if-ai/ComfyUI-IF_AI_tools)|24|23|8|5|60|
|17|[retiform-labs/comfyui-mcp-server](https://github.com/retiform-labs/comfyui-mcp-server)|26|16|14|4|60|
|18|[crewAIInc/crewAI](https://github.com/crewAIInc/crewAI)|19|18|14|8|59|
|19|[FlowiseAI/Flowise](https://github.com/FlowiseAI/Flowise)|18|21|14|6|59|
|20|[MushroomFleet/DJZ-Workflows](https://github.com/MushroomFleet/DJZ-Workflows)|19|13|7|4|43|

## 1. galElmalah/flow

- 机制示意：需求卡 → 分支画布 → 本地或远程处理 → 谱系与任务记录 → 人工审阅。
- 可借鉴：本机画布、远程与本地适配器、作业谱系和 request-id；正文需求卡仍要自行制作。
- 运行位置与交接：本机浏览器和服务器；选中本地或远程供应商分别推理；本地数据库与资产；调度与执行代理交接详见文档。
- 核验：离线演示实测通过；业务样题未实测；README 按提交 [679dc7b614](https://github.com/galElmalah/flow/blob/679dc7b614195c29314514314e20b281c403b6b1/README.md) 核对；GitHub 元数据许可证 `MIT`（不能替代人工审阅）。
- 可复制的安装、入口或探测命令：`node cli/flow.mjs --version --json`。**验收和限制：**用 Node v25.9.0 在 checkout 执行 `npm run build` 后 `npm run verify:setup`：仓库隔离离线验证返回 ok；完整业务链、两类模型和真实超时恢复未测。

## 2. lidge-ai/ima2-gen

- 机制示意：需求 → 手动选模型 → 节点图生成 → 本地图库 → 人工确认。
- 可借鉴：按供应商与 ComfyUI 工作流分别选模型，本地图片库，节点分支保留请求关联。
- 运行位置与交接：本地 web 或桌面；依选用供应商本机或远程生成；本地图库；不等于多代理自动协作。
- 核验：源码构建与 CLI 帮助实测通过；业务样题未实测；README 按提交 [37592256f0](https://github.com/lidge-ai/ima2-gen/blob/37592256f03469cb8ee1065ebca2764ef20a125b/README.md) 核对；GitHub 元数据许可证 `MIT`（不能替代人工审阅）。
- 可复制的安装、入口或探测命令：`npx ima2-gen --help`。**验收和限制：**显示命令帮助；不产生业务作品，具体 provider 仍需配置。

## 3. Bliveren/CrossGen

- 机制示意：需求 → Agent 经 MCP 提交 → 持久队列 → 图库 → 人工审阅。
- 可借鉴：桌面、CLI、MCP 共用配置与持久队列和图库，适合让代理提交并追踪素材。
- 运行位置与交接：桌面本地；推理按供应商配置；数据本地历史与图库；MCP 调用不证明多代理编排。
- 核验：队列单元测试实测通过；桌面与业务样题未实测；README 按提交 [76de83ee8b](https://github.com/Bliveren/CrossGen/blob/76de83ee8b40b1a77761ce271882aa2a73599068/README.md) 核对；GitHub 元数据许可证 `MIT`（不能替代人工审阅）。
- 可复制的安装、入口或探测命令：`gh repo view Bliveren/CrossGen --web`。**验收和限制：**打开官方页面，按 Agent Quickstart 配好提供方后提交脱敏样题；尚未试跑。

## 4. jtydhr88/ComfyArt

- 机制示意：客户约束 → 本地画布与代理 → ComfyUI 生成 → 局部编辑 → 人审。
- 可借鉴：无限画布、参考图、局部编辑和 MCP 设计代理，适合视觉迭代。
- 运行位置与交接：浏览器/本地 ComfyUI；可选 Comfy Cloud；节点与作品位置依本地设置；工具代理不等于多代理。
- 核验：源码或文档可见；业务样题未实测；README 按提交 [8b69ae3cdc](https://github.com/jtydhr88/ComfyArt/blob/8b69ae3cdc999fe707f7d36046ba4f02ba3acf81/README.md) 核对；GitHub 元数据许可证 `MIT`（不能替代人工审阅）。
- 可复制的安装、入口或探测命令：`git clone https://github.com/jtydhr88/ComfyArt ComfyUI/custom_nodes/ComfyArt`。**验收和限制：**需预装 ComfyUI 与依赖，重启后打开 /comfyart/；业务任务未实测。

## 5. Antwohlf/multi-take-image-generation-pipeline

- 机制示意：需求矩阵 → 生成候选 → 接触表 → 审核哈希 → 验证后交付。
- 可借鉴：候选图审查、哈希绑定批准、变更导致审批失效，适合防止错版交付。
- 运行位置与交接：命令行本地；manual 外部人工生成、OpenAI 为远程；本地工作目录；不声称自动多代理。
- 核验：源码或文档可见；业务样题未实测；README 按提交 [64136315ab](https://github.com/Antwohlf/multi-take-image-generation-pipeline/blob/64136315abbcd4cd99f577919a610f647f10d9de/README.md) 核对；GitHub 元数据许可证 `MIT`（不能替代人工审阅）。
- 可复制的安装、入口或探测命令：`pnpm install && pnpm demo`。**验收和限制：**需 Node 22 和 pnpm 10，查看 demo 审查表及 manifest；本机 clone 遇 HTTP 429，未实测。

## 6. Comfy-Org/ComfyUI

- 机制示意：简报 → 工作流节点 → 本地/云端模型 → 图像与流程 → 人审。
- 可借鉴：节点化图像生成及编辑和 API；以 JSON 流程复用视觉实验。
- 运行位置与交接：桌面或浏览器；推理依本地或云端配置；输出路径可配置；节点编排非多代理。
- 核验：源码或文档可见；业务样题未实测；README 按提交 [6fe8a34635](https://github.com/Comfy-Org/ComfyUI/blob/6fe8a34635f29664a0e2b12cc135c4426fe24dda/README.md) 核对；GitHub 元数据许可证 `GPL-3.0`（不能替代人工审阅）。
- 可复制的安装、入口或探测命令：`gh repo view Comfy-Org/ComfyUI --web`。**验收和限制：**按官方安装并运行基础工作流，导出流程与样图；未实测。

## 7. invoke-ai/InvokeAI

- 机制示意：参考 → 本地图像模型 → 分层画布 → 项目归档 → 人工挑选。
- 可借鉴：自托管分层画布、工作流、项目和素材管理；人工画面微调。
- 运行位置与交接：本机客户端与本机推理；具体模型看许可；项目文件本地；无证据说明多代理。
- 核验：源码或文档可见；业务样题未实测；README 按提交 [6c70d8f16d](https://github.com/invoke-ai/InvokeAI/blob/6c70d8f16d038a97c6f521f517787eb9326f2cac/README.md) 核对；GitHub 元数据许可证 `Apache-2.0`（不能替代人工审阅）。
- 可复制的安装、入口或探测命令：`gh repo view invoke-ai/InvokeAI --web`。**验收和限制：**参照官方安装项目及模型，再导入合成参考图执行；未实测。

## 8. pipixia-labs/open-creative-agent

- 机制示意：简报 → 编排器 → 创意专家分工 → 本地画布 → 人工复核。
- 可借鉴：本地画布、编排器、20 专家代理；通过 provider 密钥执行图像生成。
- 运行位置与交接：本地 FastAPI 与浏览器；Gemini 等远程服务；SQLite 和本地生成文件；README 未证实本地模型推理。
- 核验：源码或文档可见；业务样题未实测；README 按提交 [c681b9de2f](https://github.com/pipixia-labs/open-creative-agent/blob/c681b9de2f007391511928b4636a43021c3ee4c7/README.md) 核对；GitHub 元数据许可证 `NOASSERTION`（不能替代人工审阅）。
- 可复制的安装、入口或探测命令：`./scripts/start_local.sh`。**验收和限制：**需先克隆、配置模型密钥，观察代理步骤和下载产物；未实测。

## 9. langgenius/dify

- 机制示意：简报 → 文本模型 → 分支/外部图像工具 → 审阅 → 存档。
- 可借鉴：可视化工作流和模型提供方管理，用于需求归档与人工审查；需另接图像工具。
- 运行位置与交接：自托管服务与浏览器；模型按供应商配置；存储由部署决定；代理功能不等于自动切模。
- 核验：源码或文档可见；业务样题未实测；README 按提交 [1e17da8bd1](https://github.com/langgenius/dify/blob/1e17da8bd1b4d160431a9d9cee933c7acf0b91d5/README.md) 核对；GitHub 元数据许可证 `NOASSERTION`（不能替代人工审阅）。
- 可复制的安装、入口或探测命令：`gh repo view langgenius/dify --web`。**验收和限制：**依官方 compose 指南安装并接入模型；Docker 当前不可用；未实测。

## 10. langchain-ai/langgraph

- 机制示意：输入 → 状态图与模型 → 保存检查点 → 人审 → 继续。
- 可借鉴：检查点、状态图与恢复原语；适合开发者构建有审核节点的调度。
- 运行位置与交接：代码运行位置由开发者部署；本地或远程模型均需接入；数据由 checkpoint 后端决定。
- 核验：源码或文档可见；业务样题未实测；README 按提交 [288f4046d7](https://github.com/langchain-ai/langgraph/blob/288f4046d72b2af31b1c5a9b3b8f5ce6a97ed0db/README.md) 核对；GitHub 元数据许可证 `MIT`（不能替代人工审阅）。
- 可复制的安装、入口或探测命令：`pip install langgraph`。**验收和限制：**安装后按 README 示例执行状态图；仅框架，完整工作台需开发；未实测。

## 11. mcmonkeyprojects/SwarmUI

- 机制示意：输入提示 → 生成或网格参数 → Comfy 后端 → 预览对比 → 选择。
- 可借鉴：生成界面、工作流和网格；适合批量比较构图方案。
- 运行位置与交接：浏览器配本地服务器；可配置后端，数据路径依设置；不证实多代理。
- 核验：源码或文档可见；业务样题未实测；README 按提交 [a62f90db92](https://github.com/mcmonkeyprojects/SwarmUI/blob/a62f90db92a3409f269604da95f17b9b6b453c7f/README.md) 核对；GitHub 元数据许可证 `MIT`（不能替代人工审阅）。
- 可复制的安装、入口或探测命令：`gh repo view mcmonkeyprojects/SwarmUI --web`。**验收和限制：**按官方系统安装指南配置模型，生成并对比至少两张图；未实测。

## 12. MieMieeeee/comfyui-agent-skill

- 机制示意：Agent → 注册工作流参数 → 本地 ComfyUI → JSON 与输出 → 审阅。
- 可借鉴：注册工作流和结构化 JSON 可供代理安全调用 ComfyUI。
- 运行位置与交接：CLI 本地；需本地或可信自托管 ComfyUI；文件由 ComfyUI 保存；单代理调用接口。
- 核验：源码或文档可见；业务样题未实测；README 按提交 [b42d1076a7](https://github.com/MieMieeeee/comfyui-agent-skill/blob/b42d1076a7ae4ea8084fe6580080aaaeb0610eeb/README.md) 核对；GitHub 元数据许可证 `Apache-2.0`（不能替代人工审阅）。
- 可复制的安装、入口或探测命令：`python -m comfyui generate --help`。**验收和限制：**安装包并启动 ComfyUI 后显示注册参数；尚未跑图。

## 13. n8n-io/n8n

- 机制示意：表单 → 校验与路由 → 人审 → 存储/通知。
- 可借鉴：工作流自动化与集成，可连接表单、审批和任务记录；需自行设计艺术业务。
- 运行位置与交接：本地或云端服务；模型可接本地或云服务；执行数据依部署；节点工作流不等于多代理。
- 核验：源码或文档可见；业务样题未实测；README 按提交 [62f9362faa](https://github.com/n8n-io/n8n/blob/62f9362faa80d5e1bc160641f6c78eebc75050ef/README.md) 核对；GitHub 元数据许可证 `NOASSERTION`（不能替代人工审阅）。
- 可复制的安装、入口或探测命令：`npx n8n`。**验收和限制：**需 Node 兼容及网络；创建手动触发测试工作流并检查执行记录；未实测，fair-code 非简单 MIT。

## 14. AIDC-AI/ComfyUI-Copilot

- 机制示意：创作目标 → 工作流代理规划 → ComfyUI 节点 → 执行 → 审核。
- 可借鉴：多代理辅助构建、修复、改写 ComfyUI 工作流；官方 API 服务停用需自带配置。
- 运行位置与交接：本地插件；推理服务由用户配置；ComfyUI 输出存本地；提供 agent 辅助，具体交接以实现为准。
- 核验：源码或文档可见；业务样题未实测；README 按提交 [a5aa6acd99](https://github.com/ATH-MaaS/ComfyUI-Copilot/blob/a5aa6acd992fe3b42b9482d30899cdf314cdbe1c/README.md) 核对；GitHub 元数据许可证 `MIT`（不能替代人工审阅）。
- 可复制的安装、入口或探测命令：`gh repo view ATH-MaaS/ComfyUI-Copilot --web`。**验收和限制：**在已有 ComfyUI 中安装并配置 API Key/Base URL，再要求生成工作流；未实测。

## 15. TermiSenpai/comfyui-llm-agent

- 机制示意：用户请求 → 本地 LLM 工具调用 → 参数校验 → ComfyUI → 图像。
- 可借鉴：本地 llama.cpp 调用 Python 工具；参数验证后修改工作流。
- 运行位置与交接：本地 LLM 服务和本地 ComfyUI；产物位置看配置；单个工具调用代理。
- 核验：源码或文档可见；业务样题未实测；README 按提交 [ae82e69315](https://github.com/TermiSenpai/comfyui-llm-agent/blob/ae82e693156f4f27ac4df2e7d61620d695263940/README.md) 核对；GitHub 元数据许可证 `MIT`（不能替代人工审阅）。
- 可复制的安装、入口或探测命令：`gh repo view TermiSenpai/comfyui-llm-agent --web`。**验收和限制：**配置 llama.cpp 兼容端点和本地 ComfyUI，按官方操作传合成样题；未实测。

## 16. if-ai/ComfyUI-IF_AI_tools

- 机制示意：客户简报 → 本地/远程文本模型 → 提示词 → ComfyUI → 人审。
- 可借鉴：ComfyUI 节点支持本地 Ollama 及远程语言模型来整理提示。
- 运行位置与交接：本地 ComfyUI 客户端；LLM 可本地或远程；数据与输出依设置；节点不是多代理。
- 核验：源码或文档可见；业务样题未实测；README 按提交 [93130d80ad](https://github.com/if-ai/ComfyUI-IF_AI_tools/blob/93130d80ad90230bccc5c29f63f10a1c95d0eff9/README.md) 核对；GitHub 元数据许可证 `MIT`（不能替代人工审阅）。
- 可复制的安装、入口或探测命令：`gh repo view if-ai/ComfyUI-IF_AI_tools --web`。**验收和限制：**安装至已有 ComfyUI，配置一个本地 Ollama 模型，再处理虚构简报；未实测。

## 17. retiform-labs/comfyui-mcp-server

- 机制示意：代理 → MCP 请求 → ComfyUI → 批次与溯源 → 人审。
- 可借鉴：代理经 MCP 控制工作流，支持元数据和批量发现。
- 运行位置与交接：本地 MCP 与可信 ComfyUI；模型位于后端；输出及 provenance 随配置；没有多代理证明。
- 核验：源码或文档可见；业务样题未实测；README 按提交 [e9b3989d31](https://github.com/retiform-labs/comfyui-mcp-server/blob/e9b3989d31491849742b626c8e924273fe76bbe1/README.md) 核对；GitHub 元数据许可证 `NOASSERTION`（不能替代人工审阅）。
- 可复制的安装、入口或探测命令：`gh repo view retiform-labs/comfyui-mcp-server --web`。**验收和限制：**部署后按 README 测 list_models 和 text-to-image；许可识别不清需核查；未实测。

## 18. crewAIInc/crewAI

- 机制示意：需求 → 规划代理 → 创意/审查代理 → 人工验收。
- 可借鉴：角色分工代理框架，用于需求澄清、执行和反方审查；不自带艺术验收。
- 运行位置与交接：程序运行在开发者环境；模型按配置本地或远程；产物由流程决定；真实交接需用户实现。
- 核验：源码或文档可见；业务样题未实测；README 按提交 [a3bed5bab0](https://github.com/crewAIInc/crewAI/blob/a3bed5bab0c9905644b5e0bd63b1ab06cf0bb150/README.md) 核对；GitHub 元数据许可证 `MIT`（不能替代人工审阅）。
- 可复制的安装、入口或探测命令：`pip install crewai`。**验收和限制：**按官方示例创建 crew 并传虚构样题；并非现成工作台，未实测。

## 19. FlowiseAI/Flowise

- 机制示意：简报 → 可视化 Agent 流程 → 图像工具 → 审阅。
- 可借鉴：可视化 AI 工作流，适合快速搭需求澄清和模型工具链。
- 运行位置与交接：本机或自托管服务；模型取决于连接器；数据库依部署；协作能力待具体流程验证。
- 核验：源码或文档可见；业务样题未实测；README 按提交 [9291856d1e](https://github.com/FlowiseAI/Flowise/blob/9291856d1ea4a4ceea9f8fef8ce14f4f6c81e8eb/README.md) 核对；GitHub 元数据许可证 `NOASSERTION`（不能替代人工审阅）。
- 可复制的安装、入口或探测命令：`npx flowise start`。**验收和限制：**需符合 Node 版本，按官方配置模型后运行；未实测。

## 20. MushroomFleet/DJZ-Workflows

- 机制示意：选择示例工作流 → 导入 ComfyUI → 调模型 → 生成 → 人审。
- 可借鉴：ComfyUI 大量示例可作风格实验起点；不是完整工作台，许可需要澄清。
- 运行位置与交接：模板文件本地；模型推理位置取决于 ComfyUI；无多代理和自动恢复证据。
- 核验：源码或文档可见；业务样题未实测；README 按提交 [d4cb21b5a2](https://github.com/MushroomFleet/DJZ-Workflows/blob/d4cb21b5a2ea029e40b76ee81d13344b35ddb4e4/README.md) 核对；GitHub 元数据许可证 `None`（不能替代人工审阅）。
- 可复制的安装、入口或探测命令：`git clone https://github.com/MushroomFleet/DJZ-Workflows.git`。**验收和限制：**安装 ComfyUI 和相关模型后导入兼容流程；未实测，许可未识别。

## 分支：基于 Flow 文档的机制示意，非实测

正常：需求卡 → 确认授权 → 选择供应商 → plan 检查数量 → 带 request-id run → wait → 本地结果 → 人工批准。

超时：保留 runId → inspect/wait 原任务 → 若失败 retry 原任务；客户端等待超时并不证明服务器取消。用相同 request-id 恢复丢失的提交回执，避免新建重复批次。

退回：人审指出不符 → 保留原作品和评审 → 修改输入或候选 → 新一轮审批；Flow 具体实现此审批状态仍待开发或核验，不能承诺内置。

实测状态：本机另有 Node v25.9.0，已在工作目录局部安装 Flow 依赖并构建，执行仓库自带 `npm run verify:setup`，返回 `ok: true`、4 个输出。脚本用隔离临时目录和 local-color 完成图像处理，检查图片谱系、本地追踪、重复运行复用原任务且保留编辑、MCP 发现，不使用凭证或外部推理；这不是人工肖像生成，也不证明真实模型交接、故障超时或退回已测。multi-take clone 返回 HTTP 429；Docker 服务不可用。远程模型调用需要用户配置凭据并了解可能费用，肖像数据需事先取得同意。

最值得移植的机制：任务提交携带稳定 request-id，留存 runId、输入指纹、状态和已产生的文件；超时先查原任务、原任务失败再重试，不能简单在网络中断后盲目新建任务。此为针对 Flow 文档的借鉴方案，实际可靠性要在目标工作台测崩溃、重试及产物一致性。

## 评分口径与基线观测

- 业务适配 40：能否承接需求澄清、生成或整理候选、供人工挑选并保留可交付文件；偏向通用框架或仅有模板的项目减分。
- 本地远程 30：明确记录客户端与服务器位置，分别查本地模型和远程供应商接口；具备两个选项不代表自动选择或自动回退。
- 追踪恢复 20：是否有持久运行记录、产物谱系、稳定请求标识、失败恢复或人工审核机制；仅 README 论述按照保守分，不视为测试通过。
- 维护许可 10：综合代码活跃迹象、安装文档、许可清晰度；按 GitHub 检索时元数据初评，不是安全审计或商业法律意见。各数值是人工启发式评估，不保证不同评估者一致。

对统一样题的现有本机基线：Ollama `qwen3:4b`、最大输出 450 token、约 88.1 秒；本次只得到未完成的自我分析，没有交付完整需求卡、待确认问题和权益风险，因此该次按统一样题验收**失败**；不是对该模型总体能力的判断。没有配置常见远程模型 API key，无法完成真实本地—远程交接。另本机 ComfyUI `/system_stats` 响应显示 `local-git 0.38.0`，队列为空；仅确认健康接口可访问，未提交图像工作流。以上观察由主任务执行，结果留在 `work/local-baseline.json`。


## 额外限定范围的本地测试

- ima2-gen：dev 分支提交 `37592256f03469cb8ee1065ebca2764ef20a125b`、版本 3.26.11，Node 25.9.0；本地安装依赖后 `npm run build:server`、`npm run build:cli` 通过，`node bin/ima2.js --help` 正常输出。未启动服务器、接入模型或生成图像。
- CrossGen：main 分支提交 `76de83ee8b40b1a77761ce271882aa2a73599068` 的开发版 0.3.5；局部安装依赖后执行 `./node_modules/.bin/vitest run src/core/queueStore.test.ts src/core/generationQueue.test.ts`，2 个测试文件共 24 项通过。测试涵盖隔离样本中的队列存取、重复领取、失败重试和部分产物处理；这是作者的单元测试，不证明桌面软件、真实供应商或目标业务闭环可用。当前公开发行版为 0.3.4，不能把开发分支结果当作该发行包已验证。
- Flow：main 分支提交 `679dc7b614195c29314514314e20b281c403b6b1`，Node 25.9.0，仓库 `npm run verify:setup` 返回 `ok: true`，四张 local-color 处理图；不产生 AI 画作，也不涉及真实凭据和远程模型。
