<!-- Release-notes skeleton. Entries accumulate in ./Changelog.md as PRs land;
     before publishing a release, distill them:
     - user-visible changes only — no dev tooling, CI fixes, or refactors whose
       effect is already covered by another entry
     - describe outcomes, not internals: no internal module names, IPC or
       protocol details, or implementation mechanics — write what the user
       observes, not how the code achieves it
     - one line per theme: merge entries that share a root cause
     - each entry fits a single readable line (about 60 CJK characters); if it
       overflows, it is packing multiple themes or detail that belongs in the
       linked issue/PR — split it or drop the detail
     - line grammar: open with a verb (修复/新增/优化), with the platform
       first (Windows/macOS/Linux) when the change is platform-specific;
       merge sub-symptoms as 主题：症状、症状; full-width punctuation,
       「」 for UI labels, backticks for config keys and commands
     - omit the redundant suffix 「的问题」; end with the concrete symptom
       or outcome instead
     - platform entries sit under their platform heading (bold, emoji
       prefixed, ordered Windows/macOS/Linux, combined for pairs like
       macOS/Linux) at the end of their section;
       scripts/release/group-platforms.sh regroups, --check verifies
     HTML comments are stripped by the update dialog's sanitizer and hidden on
     GitHub, so they never reach users. -->
## v2.6.1

<details>
<summary><strong> 🐞 修复问题 </strong></summary>

- 修复首页「当前节点」自动延迟检测只检测当前节点、自动选择组不会切换到最低延迟节点
- 修复首页「当前节点」的代理组下拉框混入节点选项，现仅展示代理组
- 修复编辑代理组回填后「引入代理」等字段未显示已选值
- 修复扩展脚本计算的监听端口可能导致配置校验失败

</details>

<details>
<summary><strong> ✨ 新增功能 </strong></summary>

- 新增首页「当前节点」节点切换按钮，按已有探测结果切换到当前代理组最低延迟节点
- 新增首页「当前节点」规则入口、代理组和节点下拉框的本地搜索
- 新增首页「当前节点」收藏节点下拉框：按代理组保存到本地，支持收藏、取消收藏和快速切换
- 新增按订阅和代理组保存的代理链，可像普通节点一样切换并直接替换链中节点
- 新增「代理链概览」，可查看已启用的分组、全部断开或清理未使用的代理链
- 新增「连接」页按链路中的代理组名或节点名搜索连接
- 新增「编辑代理组」双击右侧代理组回填配置，支持直接修改已保存或订阅自带的代理组
- 新增从「代理」页代理组标题直接打开编辑窗口，并自动回填该代理组配置
- 新增「规则」页快速添加规则入口，打开当前订阅的规则编辑窗口

</details>

<details>
<summary><strong> 🚀 优化改进 </strong></summary>

- 优化「连接」页筛选：支持按规则和完整链路搜索，并支持多关键词模糊匹配
- 优化「链式代理」风险提示，已有代理链连接时再次进入不再弹窗
- 优化代理链，断开后自动移除运行配置中的对应节点，保留已保存的链路
- 优化「连接」页表格排序：切换页面或重启后保留排序列和方向
- 优化安装包体积：不再内置 Mihomo Alpha 内核，首次切换时提示下载并显示进度

</details>
