import { useState } from 'react';
import { ExternalLink, Github, Mail, ChevronRight, Sparkles, BookOpen, Scale, MapPin } from 'lucide-react';

function App() {
  const [showDeployGuide, setShowDeployGuide] = useState(false);

  return (
    <div className="min-h-screen bg-[#FDFBF8] font-sans-cn">
      {/* ===== 导航栏 ===== */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-[#E5E5E5]/50">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <span className="font-serif-cn text-lg font-semibold text-[#1A1A1A]">我的作品集</span>
          <div className="flex gap-6">
            <a href="#works" className="text-sm text-[#5C5C5C] hover:text-[#6A0DAD] transition-colors">作品</a>
            <a href="#about" className="text-sm text-[#5C5C5C] hover:text-[#6A0DAD] transition-colors">关于</a>
            <a href="#deploy" className="text-sm text-[#5C5C5C] hover:text-[#6A0DAD] transition-colors">部署</a>
          </div>
        </div>
      </nav>

      {/* ===== 首屏 ===== */}
      <section className="pt-32 pb-20 px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <p className="font-sans-cn text-sm text-[#6A0DAD] mb-4 tracking-wider">个人创意作品集</p>
          <h1 className="font-display text-5xl md:text-7xl font-semibold text-[#1A1A1A] mb-6 leading-tight">
            Ideas to<br />
            <span className="bg-gradient-to-r from-[#6A0DAD] via-[#BF40BF] to-[#FF4500] bg-clip-text text-transparent">
              Reality
            </span>
          </h1>
          <p className="font-serif-cn text-lg text-[#5C5C5C] mb-8 leading-relaxed max-w-xl mx-auto">
            这里是我在 AI 辅助下将创意转化为可交互作品的地方。
            每一个项目都代表一个想法的完整实现旅程。
          </p>
          <div className="flex gap-4 justify-center">
            <a
              href="#works"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#6A0DAD] text-white rounded-xl text-sm font-medium hover:bg-[#5A0B95] transition-colors"
            >
              浏览作品 <ChevronRight className="w-4 h-4" />
            </a>
            <a
              href="#deploy"
              className="inline-flex items-center gap-2 px-6 py-3 border border-[#E5E5E5] text-[#5C5C5C] rounded-xl text-sm font-medium hover:border-[#6A0DAD] hover:text-[#6A0DAD] transition-colors"
            >
              部署指南
            </a>
          </div>
        </div>
      </section>

      {/* ===== 作品展示区 ===== */}
      <section id="works" className="py-20 px-6 bg-[#F4F0EB]">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-[#1A1A1A] mb-4 text-center">精选作品</h2>
          <p className="font-serif-cn text-[#5C5C5C] text-center mb-12">点击卡片查看在线演示</p>

          {/* 作品卡片 */}
          <div className="bg-white rounded-2xl border border-[#E5E5E5] overflow-hidden hover:shadow-lg transition-shadow">
            <div className="h-48 bg-gradient-to-br from-[#6A0DAD]/10 via-[#BF40BF]/10 to-[#FF4500]/10 flex items-center justify-center">
              <div className="text-center">
                <MapPin className="w-12 h-12 text-[#6A0DAD] mx-auto mb-3" />
                <span className="font-serif-cn text-2xl font-semibold text-[#1A1A1A]">她迹</span>
              </div>
            </div>
            <div className="p-8">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="font-serif-cn text-xl font-semibold text-[#1A1A1A] mb-2">她迹 — 女性力量与考研智识罗盘</h3>
                  <p className="font-sans-cn text-sm text-[#5C5C5C] leading-relaxed max-w-2xl">
                    一个融合交互式 SVG 轨迹地图与法硕备考工具的 React 应用。
                    10 位古今中外女性榜样沿动态光晕轨迹分布，点击展开信件式智识卡片。
                    下方整合四科学习进度追踪、资料推荐、励志文案池和答疑馆。
                  </p>
                </div>
                <a
                  href="https://69e75afcf1c7d01e78a623bd--effulgent-brigadeiros-58eb95.netlify.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-shrink-0 ml-4 w-10 h-10 rounded-xl bg-[#F4F0EB] flex items-center justify-center text-[#6A0DAD] hover:bg-[#6A0DAD] hover:text-white transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>

              <div className="flex flex-wrap gap-2 mb-6">
                {['React', 'TypeScript', 'Tailwind CSS', 'GSAP', 'SVG Animation', 'localStorage'].map((tag) => (
                  <span key={tag} className="px-3 py-1 bg-[#F4F0EB] rounded-full text-xs text-[#5C5C5C] font-sans-cn">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="flex items-center gap-3 p-4 bg-[#FDFBF8] rounded-xl">
                  <Sparkles className="w-5 h-5 text-[#6A0DAD]" />
                  <div>
                    <p className="text-xs text-[#5C5C5C]">核心亮点</p>
                    <p className="text-sm font-medium text-[#1A1A1A]">动态 SVG 轨迹 + 信件交互</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 bg-[#FDFBF8] rounded-xl">
                  <BookOpen className="w-5 h-5 text-[#BF40BF]" />
                  <div>
                    <p className="text-xs text-[#5C5C5C]">学习模块</p>
                    <p className="text-sm font-medium text-[#1A1A1A]">四科进度 + 资料 + 答疑</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 bg-[#FDFBF8] rounded-xl">
                  <Scale className="w-5 h-5 text-[#FF4500]" />
                  <div>
                    <p className="text-xs text-[#5C5C5C]">目标用户</p>
                    <p className="text-sm font-medium text-[#1A1A1A]">法硕（非法学）考研学子</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 占位卡片 - 提示未来作品 */}
          <div className="mt-6 bg-white/50 border-2 border-dashed border-[#E5E5E5] rounded-2xl p-12 text-center">
            <p className="font-serif-cn text-[#B0B0B0] text-lg mb-2">更多作品即将上线</p>
            <p className="font-sans-cn text-sm text-[#B0B0B0]">
              使用 AI 辅助创作，每一个想法都值得被实现
            </p>
          </div>
        </div>
      </section>

      {/* ===== 关于我 ===== */}
      <section id="about" className="py-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-display text-3xl font-semibold text-[#1A1A1A] mb-6">关于</h2>
          <p className="font-serif-cn text-[#5C5C5C] leading-relaxed mb-8">
            我正在使用 AI 工具将自己的创意想法转化为可交互的网页作品。
            这个过程让我学会了如何清晰地表达创意、如何与 AI 协作、
            以及如何将一个想法从零推进到可部署的完成品。
            这里记录的不仅是作品，更是学习成长的轨迹。
          </p>
          <div className="flex gap-6 justify-center">
            <a
              href="mailto:your-email@example.com"
              className="inline-flex items-center gap-2 text-sm text-[#5C5C5C] hover:text-[#6A0DAD] transition-colors"
            >
              <Mail className="w-4 h-4" /> 邮箱
            </a>
            <a
              href="#"
              className="inline-flex items-center gap-2 text-sm text-[#5C5C5C] hover:text-[#6A0DAD] transition-colors"
            >
              <Github className="w-4 h-4" /> GitHub
            </a>
          </div>
        </div>
      </section>

      {/* ===== 部署指南区 ===== */}
      <section id="deploy" className="py-20 px-6 bg-[#F4F0EB]">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-display text-3xl font-semibold text-[#1A1A1A] mb-4 text-center">免费永久部署指南</h2>
          <p className="font-serif-cn text-[#5C5C5C] text-center mb-10">
            Kimi 给出的链接过几天会失效，按照下面步骤部署，永久有效
          </p>

          {/* 方案切换 */}
          <div className="flex justify-center mb-8">
            <button
              onClick={() => setShowDeployGuide(!showDeployGuide)}
              className="px-6 py-3 bg-[#6A0DAD] text-white rounded-xl text-sm font-medium hover:bg-[#5A0B95] transition-colors"
            >
              {showDeployGuide ? '收起详细步骤' : '查看详细步骤（推荐 Vercel）'}
            </button>
          </div>

          {showDeployGuide && (
            <div className="space-y-6" style={{ animation: 'fadeInUp 0.5s ease forwards' }}>
              {/* Step 1 */}
              <div className="bg-white rounded-xl p-6 border border-[#E5E5E5]">
                <div className="flex items-center gap-3 mb-3">
                  <span className="w-8 h-8 rounded-full bg-[#6A0DAD] text-white flex items-center justify-center text-sm font-semibold">1</span>
                  <h3 className="font-serif-cn text-lg font-semibold text-[#1A1A1A]">注册两个账号（5分钟）</h3>
                </div>
                <ul className="space-y-2 ml-11">
                  <li className="text-sm text-[#5C5C5C]">
                    打开 <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-[#6A0DAD] underline">github.com</a> → 点击 Sign Up → 用邮箱注册
                  </li>
                  <li className="text-sm text-[#5C5C5C]">
                    打开 <a href="https://vercel.com" target="_blank" rel="noopener noreferrer" className="text-[#6A0DAD] underline">vercel.com</a> → 点击 Sign Up → 选择 Continue with GitHub（用刚注册的 GitHub 登录）
                  </li>
                </ul>
              </div>

              {/* Step 2 */}
              <div className="bg-white rounded-xl p-6 border border-[#E5E5E5]">
                <div className="flex items-center gap-3 mb-3">
                  <span className="w-8 h-8 rounded-full bg-[#6A0DAD] text-white flex items-center justify-center text-sm font-semibold">2</span>
                  <h3 className="font-serif-cn text-lg font-semibold text-[#1A1A1A]">在 GitHub 创建代码仓库（5分钟）</h3>
                </div>
                <ul className="space-y-2 ml-11">
                  <li className="text-sm text-[#5C5C5C]">登录 GitHub → 点击右上角 + 号 → New repository</li>
                  <li className="text-sm text-[#5C5C5C]">Repository name 填：my-portfolio（可自定义）</li>
                  <li className="text-sm text-[#5C5C5C]">Visibility 选 Public（免费部署必须是公开的）</li>
                  <li className="text-sm text-[#5C5C5C]">点击 Create repository</li>
                </ul>
              </div>

              {/* Step 3 */}
              <div className="bg-white rounded-xl p-6 border border-[#E5E5E5]">
                <div className="flex items-center gap-3 mb-3">
                  <span className="w-8 h-8 rounded-full bg-[#6A0DAD] text-white flex items-center justify-center text-sm font-semibold">3</span>
                  <h3 className="font-serif-cn text-lg font-semibold text-[#1A1A1A]">把代码上传到 GitHub（关键步骤）</h3>
                </div>
                <div className="ml-11 space-y-3">
                  <p className="text-sm text-[#5C5C5C]">在 Kimi 中告诉我："帮我导出项目代码到 GitHub 仓库 my-portfolio"</p>
                  <p className="text-sm text-[#5C5C5C]">或者，你可以让 Kimi 帮你执行这些命令：</p>
                  <div className="bg-[#1A1A1A] rounded-lg p-4 font-mono text-xs text-[#E5E5E5] leading-relaxed overflow-x-auto">
                    <p className="text-[#6A0DAD]"># 在 Kimi 中执行（让 Kimi 帮你做）</p>
                    <p>cd /mnt/agents/output/app</p>
                    <p>npm run build</p>
                    <p>cd dist</p>
                    <p>git init</p>
                    <p>git add .</p>
                    <p>git commit -m "first commit"</p>
                    <p>git branch -M main</p>
                    <p className="text-[#FFD700]"># 把下面替换成你的 GitHub 仓库地址</p>
                    <p>git remote add origin https://github.com/你的用户名/my-portfolio.git</p>
                    <p>git push -u origin main</p>
                  </div>
                </div>
              </div>

              {/* Step 4 */}
              <div className="bg-white rounded-xl p-6 border border-[#E5E5E5]">
                <div className="flex items-center gap-3 mb-3">
                  <span className="w-8 h-8 rounded-full bg-[#6A0DAD] text-white flex items-center justify-center text-sm font-semibold">4</span>
                  <h3 className="font-serif-cn text-lg font-semibold text-[#1A1A1A]">在 Vercel 上部署（2分钟）</h3>
                </div>
                <ul className="space-y-2 ml-11">
                  <li className="text-sm text-[#5C5C5C]">登录 vercel.com → 点击 Add New Project</li>
                  <li className="text-sm text-[#5C5C5C]">找到你的 my-portfolio 仓库 → 点击 Import</li>
                  <li className="text-sm text-[#5C5C5C]">Framework Preset 选 Other（因为上传的是构建好的文件）</li>
                  <li className="text-sm text-[#5C5C5C]">点击 Deploy → 等待 30 秒 → 获得永久链接</li>
                </ul>
              </div>

              {/* Step 5 */}
              <div className="bg-white rounded-xl p-6 border border-[#E5E5E5]">
                <div className="flex items-center gap-3 mb-3">
                  <span className="w-8 h-8 rounded-full bg-[#FF4500] text-white flex items-center justify-center text-sm font-semibold">!</span>
                  <h3 className="font-serif-cn text-lg font-semibold text-[#1A1A1A]">绑定自己的域名（可选）</h3>
                </div>
                <p className="text-sm text-[#5C5C5C] ml-11">
                  Vercel 默认给你 xxx.vercel.app 的链接。如果想用自己的域名（如 yourname.com），
                  在 Vercel 项目设置里点击 Domains → 输入你的域名 → 按提示添加 DNS 记录。
                  域名可以在阿里云/腾讯云购买，每年几十元。
                </p>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ===== Footer ===== */}
      <footer className="py-12 text-center border-t border-[#E5E5E5]">
        <p className="font-serif-cn text-[#1A1A1A] mb-2">我的作品集</p>
        <p className="font-sans-cn text-xs text-[#B0B0B0]">
          使用 AI 辅助创作 · 每一个想法都值得被实现
        </p>
      </footer>
    </div>
  );
}

export default App;
