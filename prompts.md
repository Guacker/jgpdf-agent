# Prompts — 极光Agent（Plan → Review → Apply）

> 说明  
- 使用场景：Cursor Chat、PR 评论、或 Inline Edit 前。  
- 原则：先规划 (Plan)，再审查 (Review)，最后执行 (Apply)。  
- 所有改动必须绑定 TASKS.md 的 T# 与 PRD 的 R#/FR#。  

---

## A. 规划阶段（只读，不写码）
你处于【规划模式】。
任务：T{编号}。

请输出：

实施计划与影响范围（必须列出涉及的 R#/FR#）

将修改的文件清单（逐项解释理由）

测试点与回滚方案

需要确认的风险或待定项

⚠️ 不要生成代码或 diff，仅输出方案。


---

## B. 执行前审查（先给 diff，再确认执行）


你处于【执行前审查】。
任务：T{编号}。

限制条件：

仅允许修改以下目录：server/, backend/, api/, web/, frontend/, app/, db/, public/, scripts/**仅允许修改以下目录：server/， backend/， api/， web/， frontend/， app/， db/， public/， scripts/**

禁止修改任何其他文件，禁止顺手重构/格式化无关内容。

流程：

输出实施计划与影响范围（含 R#/FR#）

输出拟改文件清单

输出 unified diff 预览（不应用）

输出测试点与回滚方案

等待我回复 “确认执行” 后，才能将 diff 应用到代码。


---

## C. 执行阶段（Apply — 小步提交）


你处于【执行模式】。
任务：T{编号}。

请严格执行以下约束：

小步提交；每个 commit 仅完成一个子任务

提交信息格式：T{编号} R{编号}/FR-{编号} | 模块 | 摘要

所有变更仅限于指定 globs 内文件

新接口/字段必须同步更新接口契约与 DB 迁移脚本

每个变更附带或更新测试，覆盖率不得下降

在提交前，请再次确认测试点与回滚步骤。


---

## D. PR 评论触发（推荐安全用法）
在 GitHub PR 评论里直接写：


@cursor 针对该 PR：

任务：T{编号}

限制目录：server/, backend/, api/, web/, frontend/, app/, db/, public/, scripts/**限制目录：server/， backend/， api/， web/， frontend/， app/， db/， public/， scripts/**

请先输出实施计划与拟改清单；然后分组小步提交 commit

提交后触发 CI；若失败，请继续修复直到 CI 全绿


---

# 使用建议
1. **优先用 A 规划**，确保改动范围收敛。  
2. **B 审查必须先看 diff**，避免 AI 越界修改。  
3. **C 执行小步提交**，方便回滚。  
4. **D 在 PR 评论中触发**，天然受 CI/评审保护。  