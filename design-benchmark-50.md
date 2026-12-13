# GitHub 设计系统与组件：前 50 对标记录

检索日期：2026-12-13（Asia/Shanghai）。GitHub REST 搜索 `q=topic:design-system topic:ui-components`，按 `stars` 降序，`per_page=50`；结果总数 1279。这是符合两个仓库自标主题的前 50，不是全世界设计质量前 50。标注的适用性依据仓库名称与官方元数据初筛，不等于部署验证、无障碍认证或许可审计。Star 是热度，不代表质量。

[可复查原榜](https://github.com/search?q=topic%3Adesign-system+topic%3Aui-components&type=repositories&s=stars&o=desc) · [API 数据文件](design-systems-components-top50.json)。仓库描述、Stars 与维护状态会变化。

|原榜排名|仓库|Stars|对本任务的适用性|
|---:|---|---:|---|
|1|[chakra-ui/chakra-ui](https://github.com/chakra-ui/chakra-ui)|40,796|适合参考表单、标签与反馈；React 实现不能直接整包移植静态站|
|2|[primer/css](https://github.com/primer/css)|13,068|适合参考清晰的控件层级、CSS token；产品文档风格不必照搬|
|3|[themesberg/flowbite](https://github.com/themesberg/flowbite)|9,415|适合查表单和基础组件状态；Tailwind 依赖非本项目必须|
|4|[unovue/reka-ui](https://github.com/unovue/reka-ui)|7,005|参考无样式交互与键盘行为；Vue 技术栈不同|
|5|[gluestack/gluestack-ui](https://github.com/gluestack/gluestack-ui)|5,388|参考跨端组件状态；React Native 不应当直接移植|
|6|[heroui-inc/heroui-native](https://github.com/heroui-inc/heroui-native)|3,735|原生移动端组件，不直接适用于静态网页|
|7|[carbon-design-system/carbon-components-svelte](https://github.com/carbon-design-system/carbon-components-svelte)|2,925|Carbon 的 Svelte 组件实现，参考行为和规范；不必引入 Svelte|
|8|[lobehub/lobe-ui](https://github.com/lobehub/lobe-ui)|2,316|面向 AI 产品组件，参考模型工作流呈现；技术栈不匹配|
|9|[reshaped-ui/reshaped](https://github.com/reshaped-ui/reshaped)|2,260|参考组件与设计文件的系统化对应；许可和具体组件需逐项核对|
|10|[Caho1/open-claude-ui](https://github.com/Caho1/open-claude-ui)|1,833|特定产品重现，仅参考交互研究，不能复制其品牌及界面|
|11|[axadrn/shadcn-templ](https://github.com/axadrn/shadcn-templ)|1,816|参考无障碍组件；templ/Go 技术栈与静态站不同|
|12|[TailGrids/tailgrids](https://github.com/TailGrids/tailgrids)|1,667|参考页面基础组件；不必迁移 Tailwind/React|
|13|[BoardUI/boardui](https://github.com/BoardUI/boardui)|1,553|AI 交互组件参考；需甄别可用功能与业务场景|
|14|[jsartisan/react-native-magnus](https://github.com/jsartisan/react-native-magnus)|1,214|React Native 框架，不直接适配静态站|
|15|[radix-ui/website](https://github.com/radix-ui/website)|1,050|Radix 的官网与文档：可参考组件指南与演示；本仓库不是通用组件包|
|16|[eva-design/eva](https://github.com/eva-design/eva)|899|可参考设计 token 与品牌适配；需核对当前维护状态|
|17|[starwind-ui/starwind-ui](https://github.com/starwind-ui/starwind-ui)|781|Astro 及多框架组件的组织方式参考；不需整套接入|
|18|[rizznme/cosmic-ui](https://github.com/rizznme/cosmic-ui)|768|科幻风视觉与艺术主题不符，低适配|
|19|[blazorblueprintui/ui](https://github.com/blazorblueprintui/ui)|713|Blazor 组件库，Web 无障碍思路可参照；非本项目技术栈|
|20|[pulkitxm/claude-directory](https://github.com/pulkitxm/claude-directory)|702|UI 实验灵感集合，需逐项核实许可，不可当实测规范|
|21|[mondaycom/vibe](https://github.com/mondaycom/vibe)|697|可参考清晰的产品组件规范；不复制 Monday 品牌|
|22|[alexyakir/functional-ui-kit](https://github.com/alexyakir/functional-ui-kit)|622|Figma 与 React 组件映射可以参考；非网站依赖|
|23|[NextAdminHQ/nextjs-admin-dashboard](https://github.com/NextAdminHQ/nextjs-admin-dashboard)|613|管理后台模板与读者目标不匹配，低适配|
|24|[kikkupico/ambientcss](https://github.com/kikkupico/ambientcss)|602|灯光和视觉效果实验；避免持续装饰动效和无障碍风险|
|25|[vaadin/web-components](https://github.com/vaadin/web-components)|587|参考标准 Web Components；企业风格非艺术站必需|
|26|[sinanata/unity-ui-toolkit-design-system](https://github.com/sinanata/unity-ui-toolkit-design-system)|578|Unity 编辑器组件，非 Web 参考|
|27|[ZacharyZhang-NY/Ely-GPUI-Components](https://github.com/ZacharyZhang-NY/Ely-GPUI-Components)|572|GPUI 桌面组件，不直接适合网页|
|28|[ancoleman/ai-design-components](https://github.com/ancoleman/ai-design-components)|542|AI 辅助设计资料而非组件实现；质量与许可需逐项核对|
|29|[Seokwoooo/lucian-uxui-prompt](https://github.com/Seokwoooo/lucian-uxui-prompt)|512|互动组件示例及提示词，可借鉴状态探索；不等于实测产品组件|
|30|[appica-dev/appica-ui](https://github.com/appica-dev/appica-ui)|508|参考 Web 组件状态与可访问性；具体功能待进一步核查|
|31|[twilio-labs/paste](https://github.com/twilio-labs/paste)|485|Twilio 官方设计系统；参考组件文档和无障碍，不照搬品牌|
|32|[thesephist/blocks.css](https://github.com/thesephist/blocks.css)|479|CSS 视觉效果实验；立体风格不必用于本站|
|33|[vmware-clarity/ng-clarity](https://github.com/vmware-clarity/ng-clarity)|437|Angular 组件体系，参考语义状态即可|
|34|[formwerkjs/formwerk](https://github.com/formwerkjs/formwerk)|422|Vue 表单框架；字段验证方法可迁移，依赖不适用|
|35|[siemens/ix](https://github.com/siemens/ix)|404|工业场景设计系统；借鉴信息层级，视觉语境不同|
|36|[illacloud/illa-design](https://github.com/illacloud/illa-design)|353|React 组件库，参考响应式和交互状态|
|37|[Ocean-Industries-Concept-Lab/openbridge-webcomponents](https://github.com/Ocean-Industries-Concept-Lab/openbridge-webcomponents)|348|航海工业 Web Components，借鉴可读性，业务情景不同|
|38|[blueprintui/blueprintui](https://github.com/blueprintui/blueprintui)|334|参考 Web Components；不假设与站点兼容|
|39|[lobehub/lobe-mygo](https://github.com/lobehub/lobe-mygo)|322|Go 原生组件，不适用本网页|
|40|[SAP/fundamental-ngx](https://github.com/SAP/fundamental-ngx)|301|SAP Angular 实现；参考规范，不能直接移植|
|41|[RayVelez27/instalanding.ai](https://github.com/RayVelez27/instalanding.ai)|299|落地页示例与动效灵感，须逐项确认版权和可访问性|
|42|[whopio/frosted-ui](https://github.com/whopio/frosted-ui)|296|可参考组件视觉层级；不复制 Whop 品牌|
|43|[Decathlon/vitamin-web](https://github.com/Decathlon/vitamin-web)|289|Decathlon 组件实现；参考一致性及响应式|
|44|[altai-ui/qui-max](https://github.com/altai-ui/qui-max)|281|Vue 新拟物组件，需审慎对比度；与当前视觉方向未必一致|
|45|[ComradeAERGO/Awesome-Neobrutalism](https://github.com/ComradeAERGO/Awesome-Neobrutalism)|265|新粗野设计资源索引，非规范实现且风格不直接匹配|
|46|[NEORUAA/Glasmio](https://github.com/NEORUAA/Glasmio)|254|Android Compose 复刻视觉，非 Web；品牌与准确性不可直接套用|
|47|[epam/UUI](https://github.com/epam/UUI)|252|React 企业组件，参考数据输入交互|
|48|[ebs-integrator/ebs-design](https://github.com/ebs-integrator/ebs-design)|252|React 企业工具包，非现有静态站技术栈|
|49|[nikhils4/ui-beats](https://github.com/nikhils4/ui-beats)|236|动画 React 组件，参考状态过渡；需验证减弱动效与许可|
|50|[ayroui/bootstrap-ui-components](https://github.com/ayroui/bootstrap-ui-components)|209|Bootstrap HTML 组件，参考表单与栅格；不引入整个框架|

## 深读可迁移规则与验收

|来源|看到的具体机制|迁移到本网站|边界|
|---|---|---|---|
|[Chakra UI Tabs](https://chakra-ui.com/docs/components/tabs)|示例拆成 List、Trigger、Indicator、Content，文档给不同状态与变体|三个流程分支必须可见当前状态，键盘可访问并能读到对应说明|不要求引入 React/Chakra；文档可见不证明本站已通过测试|
|[Primer Button](https://primer.style/product/components/button/)|将按钮类型、状态和语义组织成组件文档|主按钮、次按钮和不可用状态有稳定视觉区别，按键名称与操作结果一致|GitHub 产品语言不应被照搬成艺术品牌|
|[Carbon Motion](https://www.carbondesignsystem.com/building-blocks/foundations/motion/overview)|区分用于任务操作的 productive motion 和少量表达性的 expressive motion|数字更新、分支选择使用简短状态反馈；艺术插图使用轻微可关闭动效|不机械套用 IBM 设计 token，也不能以动效掩盖延迟|
|[Base UI Accessibility](https://base-ui.com/react/overview/accessibility)|记录键盘导航、ARIA、焦点管理；明确开发者仍需提供可见焦点|Tab 可到达控件，focus 可见，输入与状态有可读名称；在浏览器操作验证|Base UI 不属于这次双主题前 50；为补充无障碍一手规范；规范不是本站自动达标证明|
|[Carbon Tabs](https://www.carbondesignsystem.com/building-blocks/core/components/tabs/guidelines)|标签用于同一语境内的关联内容，页面提供样式与交互示例|只有同级内容才用分支选择，不能把无关联的长期内容藏在标签后|此处借鉴交互逻辑，首页现有分支是按钮组，不强行宣称已实现 tab 语义|
|[Apple Motion](https://developer.apple.com/design/human-interface-guidelines/motion?changes=l_9_3)|动效应目的明确、简短、可中断、可选|以用户操作驱动细节，禁止自动视差遮盖关键信息；减少动态时内容仍完整|适用于设计原则，不复制 Apple 的商标、图形或独有品牌|
|[W3C WCAG 2.3.3](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html)|AAA 级成功准则涉及非必要交互动效可关闭，说明可通过系统减弱动效偏好实现|使用 prefers-reduced-motion 时取消非必要动效，保留选中、错误和结果的静态反馈|这一条为 AAA，不能因为支持一个条件就声称 WCAG 2.2 全面合规|

## 任务专用验收建议

1. 保留现有首页、研究页、决策页和计算器行为；不要用假图片暗示是用户真实画作。
2. 丰富视觉层次时清晰区分原创示意和真实有权素材；桌面与手机不出现整页横向溢出。
3. 基本操作有可见焦点、所选状态、错误与零工时提示；在真实浏览器分别操作。
4. 动效只说明状态变化；`prefers-reduced-motion: reduce` 下关停非必要动态，不阻断内容或键盘。
5. 用实际浏览器检查首页、内部阅读页和公网部署，保留结果、构建版本和性能变化；初步对标不构成用户测试。
