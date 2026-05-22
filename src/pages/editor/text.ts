import editorImage from '@/assets/p.png'

const editorTutorialHtml = `
<div style="font-family: 'Source Han Serif SC', 'Noto Serif SC', 'Songti SC', 'SimSun', serif;">
<h1 style="text-align: center;">富文本编辑器使用教程（完整实践版）</h1>
<p style="text-align: center; color: #6b7280;">适用于日常写作、技术文档、运营文章与团队协作内容编辑</p>

<h2>一、什么是富文本编辑器</h2>
<p>
  富文本编辑器是一种<strong>所见即所得（WYSIWYG）</strong>的内容编辑工具。你可以像使用文档软件一样编排文章，
  直接设置<em>加粗、斜体、下划线、删除线</em>，插入链接、图片、音视频和表格，并快速输出结构清晰的 HTML 内容。
</p>
<p>
  对于后台管理系统来说，富文本编辑器非常适合发布公告、产品说明、帮助中心、活动规则和知识库内容。
  如果你需要同时兼顾效率和排版质量，它通常是最稳妥的选择。
</p>

<h2>二、快速上手</h2>
<h3>2.1 新建与输入</h3>
<p>打开编辑器后，直接输入正文即可。建议先完成文章结构，再统一调整样式。</p>
<p>示例结构：标题 -> 导语 -> 小节标题 -> 正文段落 -> 总结。</p>

<h3>2.2 选择文本并应用格式</h3>
<p>
  鼠标选中文本后，点击工具栏按钮即可生效。例如：
  <strong>重点信息</strong>、
  <em>术语解释</em>、
  <u>关键步骤</u>、
  <s>过期内容</s>、
  <code>inlineCode()</code>。
</p>
<p>
  你也可以使用高亮：
  <mark>这是需要读者重点关注的提示文本</mark>，
  再搭配颜色区分信息层级。
</p>

<h3>2.3 撤销、重做与格式刷</h3>
<p>
  如果格式设置错误，优先使用<strong>撤销</strong>恢复；如果误撤销，可使用<strong>重做</strong>找回操作。
  当你要把同一套样式复制到多个段落时，建议使用<strong>格式刷</strong>，效率会明显提升。
</p>

<h2>三、文本样式能力说明</h2>
<h3>3.1 标题层级（Heading）</h3>
<h1>这是一级标题示例</h1>
<h2>这是二级标题示例</h2>
<h3>这是三级标题示例</h3>
<h4>这是四级标题示例</h4>
<p>建议：一篇文章通常只保留一个一级标题，其余使用二级与三级标题组织层次。</p>

<h3>3.2 字体、字号与颜色</h3>
<p>
  <span style="font-family: 'Source Han Serif SC', 'Noto Serif SC', 'Songti SC', 'SimSun', serif;">字体示例：思源宋体（正文）</span> |
  <span style="font-family: 'Source Han Serif SC', 'Noto Serif SC', 'Songti SC', 'SimSun', serif;">字体示例：思源宋体（小标题）</span> |
  <span style="font-family: 'Source Han Serif SC', 'Noto Serif SC', 'Songti SC', 'SimSun', serif;">字体示例：思源宋体（说明文字）</span>
</p>
<p>
  <span style="font-size: 12px;">字号 12</span> /
  <span style="font-size: 16px;">字号 16</span> /
  <span style="font-size: 22px;">字号 22</span>
</p>
<p>
  <span style="color: #ef4444;">红色警告</span>、
  <span style="color: #2563eb;">蓝色说明</span>、
  <span style="color: #16a34a;">绿色成功</span>、
  <span style="background-color: #fef08a;">黄色背景强调</span>
</p>

<h3>3.3 上下标、对齐、行高、段间距</h3>
<p>化学式示例：H<sub>2</sub>O；数学示例：x<sup>2</sup> + y<sup>2</sup> = z<sup>2</sup>。</p>
<p style="text-align: left;">左对齐文本：适合正文阅读。</p>
<p style="text-align: center;">居中文本：适合标题、口号、通知类内容。</p>
<p style="text-align: right;">右对齐文本：适合签名、日期、金额等信息块。</p>
<p style="line-height: 1.9; margin-bottom: 20px;">
  这一段设置了较高行距与段后间距，用于演示行高和段落间距控制。
  在长文场景中，合理的行距可以降低阅读疲劳，提高信息吸收效率。
</p>

<h2>四、结构化内容排版</h2>
<h3>4.1 列表</h3>
<ul>
  <li>先写提纲，后扩展细节。</li>
  <li>每段只表达一个核心观点。</li>
  <li>关键结论放在段首或段尾。</li>
</ul>
<ol>
  <li>确定目标读者。</li>
  <li>组织章节结构。</li>
  <li>统一语气与术语。</li>
  <li>检查错别字与链接。</li>
</ol>

<h3>4.2 引用与分隔线</h3>
<blockquote>
  写作建议：先完成可读版本，再进行排版美化。内容价值永远优先于视觉效果。
</blockquote>
<hr />
<p>分隔线常用于区分主题模块、问答区域或附录内容。</p>

<h2>五、链接与媒体插入</h2>
<h3>5.1 插入链接</h3>
<p>
  推荐写法：
  <a href="https://react.dev/" target="_blank" rel="noopener noreferrer">React 官方文档</a>，
  链接文本应具有语义，避免使用“点击这里”这类模糊描述。
</p>

<h3>5.2 插入图片</h3>
<p>可用于展示流程图、产品截图和视觉素材。示例：</p>
<p>
  <img
    src="${editorImage}"
    alt="桌面办公与写作场景"
    style="max-width: 100%; border-radius: 8px;"
  />
</p>

<h3>5.3 插入视频</h3>
<p>视频适合用来演示操作流程或课程讲解：</p>
<p>
  <video controls style="max-width: 100%;">
    <source src="https://www.w3schools.com/html/mov_bbb.mp4" type="video/mp4" />
    当前浏览器不支持 video 标签。
  </video>
</p>

<h3>5.4 插入音频</h3>
<p>音频可用于播客、课程配音、采访片段：</p>
<p>
  <audio controls>
    <source src="https://www.w3schools.com/html/horse.mp3" type="audio/mpeg" />
    当前浏览器不支持 audio 标签。
  </audio>
</p>

<h2>六、表格与代码</h2>
<h3>6.1 表格（InsertTable）</h3>
<table border="1" cellpadding="8" cellspacing="0" style="border-collapse: collapse; width: 100%;">
  <thead>
    <tr>
      <th>功能模块</th>
      <th>用途</th>
      <th>建议频率</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>标题与段落</td>
      <td>组织内容结构</td>
      <td>每篇必用</td>
    </tr>
    <tr>
      <td>文字样式</td>
      <td>突出重点信息</td>
      <td>按需使用</td>
    </tr>
    <tr>
      <td>链接/媒体</td>
      <td>扩展信息维度</td>
      <td>中高频</td>
    </tr>
    <tr>
      <td>表格/代码块</td>
      <td>表达结构化与技术内容</td>
      <td>技术文档常用</td>
    </tr>
  </tbody>
</table>

<h3>6.2 行内代码与代码块</h3>
<p>命令行示例：<code>npm run dev</code>。</p>
<pre><code>function formatArticle(title, sections) {
  return {
    title,
    sectionCount: sections.length,
    updatedAt: new Date().toISOString(),
  }
}
</code></pre>

<h2>七、推荐写作流程（实战）</h2>
<ol>
  <li>先确定主题和读者对象。</li>
  <li>建立标题层级，保证结构清晰。</li>
  <li>补充案例、链接、图片或视频，提高可读性。</li>
  <li>统一字体、颜色、行高和段落间距。</li>
  <li>最后检查：错别字、链接有效性、表格对齐、媒体可访问性。</li>
</ol>

<h2>八、常见问题与建议</h2>
<p><strong>Q1：为什么不建议全篇都用高亮和颜色？</strong><br />A：过多强调会削弱重点，建议 10% 以内文本做视觉突出。</p>
<p><strong>Q2：内容很长时如何提升阅读体验？</strong><br />A：使用多级标题、列表、引用和表格，拆分长段落，减少信息密度。</p>
<p><strong>Q3：什么时候使用代码块？</strong><br />A：当内容包含命令、配置、脚本时，使用代码块能避免样式混淆并提升可复制性。</p>

<h2>九、结语</h2>
<p>
  通过本教程，你可以完整掌握富文本编辑器的核心能力：文本格式、结构排版、链接媒体、表格代码与内容规范。
  建议在团队中形成统一排版标准，让每篇文章都具备一致、专业、易读的呈现效果。
</p>
</div>
`

export default editorTutorialHtml
