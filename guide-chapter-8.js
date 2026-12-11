(() => {
  const m = String.raw;
  const guides = [
    ['8.1','167–172','把求出的式子在原题各个连通区间上求导。原题包含拼接点时，另外检查该点的导数。',[
      ['原函数与积分常数','在同一连通区间上，导数相同的两个函数之差为常数','各分支的常数可以独立取。题给区间跨过接点时，要用一个原函数连成整体。'],
      ['线性性质',m`\(\int(af+bg)\,\mathrm dx=a\int f\,\mathrm dx+b\int g\,\mathrm dx\)`,'先取两函数共同定义的区间。分开计算所产生的常数最后合并。'],
      ['幂、对数和反三角积分',m`\(\int x^{-1}\,\mathrm dx=\ln|x|+C\)`,'一般幂积分须排除指数 −1。反三角函数的主值范围决定回代结果。'],
      ['存在性与必要条件','导函数满足介值性质。连续被积函数有原函数，可在后续用微积分基本定理证明。','分段函数在拼接点有原函数时，必须检验差商。导函数可以不连续。'],
    ]],
    ['8.2','173–181','写明复合函数的内层和微分，或写出逆代换的单调区间。分部前检查余下的积分是否更简单。',[
      ['第一换元法',m`若 \(F'=f\)，则 \([F(u(x))]'=f(u(x))u'(x)\)。`,'直接使用链式法则。u 的值域要落在 F 的定义区间。'],
      ['第二换元法','先以新变量表示原变量，再消去新变量。','选取可逆的区间，根号开方保留绝对值，在每支上分别确定符号及常数。'],
      ['分部积分',m`\(\int u\,\mathrm dv=uv-\int v\,\mathrm du\)`,'写出 u、dv、du、v，递推要说明起点与参数范围。'],
      ['双曲和三角代换','选代换使根式化为单项。','根式内部可能为零。若题中保留端点，先在内部求解，再检查单侧导数。'],
    ]],
    ['8.3','182–190','把分母分成实一次因式和不可约二次因式。换元带来的断点要回到原函数定义域判断。',[
      ['多项式除法','先化为多项式与真分式之和。','先处理分子次数不低于分母的情形。'],
      ['部分分式','重因子的每个幂都列项。二次因子的分子写成一次式。','通分成多项式恒等式再比较系数，可以在原式排除的点代入恒等式。'],
      ['半角正切与分支',m`\(t=\tan(\tfrac x2)\) 将正弦、余弦和微分化为有理式。`,'若原被积函数在半角正切极点仍有定义，要核验原函数的跨点延拓。'],
      ['根式有理化','一次式或一次分式的根号可以直接当作新变量。','平方、解出 x 和回代时记录新变量的范围。'],
    ]],
    ['8.total','190–191','先看整体结构，再选代换、分部、待定系数或递推。对每一问独立写出定义区间和反求导检查。',[
      ['混合积分','用分部拆出同类积分，或选代换消去根式。','出现同一个积分时列等式消元。所有等式在同一个区间内比较。'],
      ['递推','把含 n 的积分化成低阶积分。','写出递推适用范围和起始值，零参数或导致除零的指数单独处理。'],
      ['原函数判断','通过求导、导函数介值或端点差商判断。','积分符号代表一族原函数。跨段表达式须在接点验证可导。'],
    ]],
  ];
  for (const [id,pages,note,rows] of guides) {
    window.REVIEW_NOTES[id]=note;
    window.REVIEW_GUIDES[id]={
      location:'华师大第六版上册，印刷第 '+pages+' 页。',
      headers:['概念','可用结论','核对条件'],
      rows,
      cues:[],
    };
  }

  const nodes=[
    ['root','不定积分',408,15,'把结果求导还原被积函数，并确认各连通区间的积分常数。',m`\(F'=f\)`,'8.1:example:1'],
    ['rules','基本积分和线性性质',90,105,'先拆分，再识别幂、指数、三角或反三角积分。指数等于负一时改用对数。',m`\(\int\tfrac{\mathrm dx}{x}=\ln|x|+C\)`,'8.1:exercise:1'],
    ['substitution','换元积分',410,105,'寻找整体微分。使用逆代换时先选择可逆的分支。',m`\([F(u(x))]'=f(u(x))u'(x)\)`,'8.2:example:8'],
    ['parts','分部积分',720,105,'选取容易微分的部分和能够先积分的部分。重复出现原积分时列等式移项。',m`\(\int u\,\mathrm dv=uv-\int v\,\mathrm du\)`,'8.2:example:12'],
    ['rational','部分分式',110,236,'真分式分解时逐一列出重因子的所有幂，通分后求系数。',m`\(\tfrac A{x-a}+\tfrac B{(x-a)^2}\)`,'8.3:example:1'],
    ['radical','根式换元',410,236,'开平方后的符号由换元分支决定，回代时保留原题的每一个区间。',m`\(t=\sqrt{x^2-a^2}\)`,'8.3:example:5'],
    ['trig','三角有理式',720,236,'半角代换或正切代换把三角函数化成有理式。检查换元极点是否属于原题。',m`\(t=\tan(\tfrac x2)\)`,'8.3:example:4'],
    ['recursion','递推与起始积分',270,355,'计算基础项后再用递推。先排除会让递推式分母为零的参数。',m`\(I_n=A_n+B_nI_{n-2}\)`,'8.2:example:13'],
    ['continuity','原函数的跨点拼接',580,355,'对齐各段端点的值，再用差商或中值定理核验导数。',m`\(F'_-(a)=F'_+(a)=f(a)\)`,'8.1:exercise:6'],
  ];
  const edges=[
    ['root','rules'],['root','substitution'],['root','parts'],
    ['substitution','radical'],['substitution','trig'],['trig','rational'],
    ['parts','recursion'],['trig','continuity','换元极点处原式若连续，用相邻分支的积分常数对齐。'],
    ['radical','continuity','先确定根式在端点是否有定义，再检查所得原函数的端点差商。'],
  ];
  window.REVIEW_MINDMAPS[8]={
    title:'不定积分',
    description:'从被积式的结构选方法，回代后用求导和区间条件检查结果。',
    nodes:nodes.map(([id,label,x,y,explanation,formula,question])=>({
      id,label,x,y,explanation,formula,question,reference:window.REVIEW_SOLUTIONS[question].reference,
    })),
    edges:edges.map(([from,to,text])=>({from,to,cross:Boolean(text),text})),
  };

  const topics=[
    ['integralMethods','换元与分部积分','识别整体微分，明确代换区间，再用分部降低难度。','§8.1–§8.2，印刷 167–181 页。',[
      ['取复合函数的一整项作变量',m`求 \(\int x^3(1+x^4)^7\,\mathrm dx\)。`,'把括号内的式子作为新变量。',
        m`令 \(u=1+x^4\)，则 \(\mathrm du=4x^3\,\mathrm dx\)，链式法则在全轴成立，
\[
I=\tfrac14\int u^7\,\mathrm du=\tfrac{(1+x^4)^8}{32}+C.
\]`],
      ['分部消去对数',m`在 \(x>0\) 求 \(\int x^2\ln x\,\mathrm dx\)。`,'先求幂函数的原函数，再微分对数。',
        m`取 \(u=\ln x\)，\(\mathrm dv=x^2\,\mathrm dx\)。于是 \(v=\tfrac{x^3}{3}\)，\(\mathrm du=\tfrac{\mathrm dx}{x}\)，
\[
I=\tfrac{x^3}{3}\ln x-\tfrac13\int x^2\,\mathrm dx
=\tfrac{x^3}{3}\ln x-\tfrac{x^3}{9}+C.
\]`],
      ['分部两次封闭',m`求 \(\int e^x\sin(2x)\,\mathrm dx\)。`,'每次取指数函数为被积分项。',
        m`令 \(I,J\) 分别为指数乘以 \(\sin(2x)\) 和 \(\cos(2x)\) 的一个原函数。取适当的积分常数后二次分部得
\[\begin{aligned}
I&=e^x\sin(2x)-2J,\\
J&=e^x\cos(2x)+2I.
\end{aligned}\]
代入解得全体原函数 \(\tfrac{e^x}{5}[\sin(2x)-2\cos(2x)]+C\)。直接求导也得原式。`],
      ['根式与平方同时换元',m`在 \(|x|<2\) 求 \(\int x^2\sqrt{4-x^2}\,\mathrm dx\)。`,'代换角限制在余弦为正的区间。先将正弦与余弦的积合为倍角。',
        m`取 \(x=2\sin t\)，\(-\tfrac\pi2<t<\tfrac\pi2\)，则 \(\sqrt{4-x^2}=2\cos t\)，\(\mathrm dx=2\cos t\,\mathrm dt\)。代入得
\[\begin{aligned}
I&=16\int\sin^2t\cos^2t\,\mathrm dt\\
&=2\int(1-\cos4t)\,\mathrm dt\\
&=2t-\tfrac12\sin4t+C.
\end{aligned}\]
回代 \(t=\arcsin(\tfrac x2)\)。`],
      ['原函数经过绝对值接点',m`求 \(\int |x-1|\,\mathrm dx\) 在全轴上的原函数。`,'在两侧分别求导，在接点用差商。',
        m`取 \(F(x)=\tfrac12(x-1)|x-1|\)。在 \(x>1\) 和 \(x<1\) 分别求导得 \(x-1\) 与 \(1-x\)。在接点差商为
\[
\frac{F(1+h)-F(1)}h=\tfrac12|h|\longrightarrow0.
\]
故 \(F'=|x-1|\) 在全轴成立，答案为 \(F+C\)。`],
    ]],
    ['rationalRadical','有理函数与根式积分','先辨认分母因子和定义区间，再决定部分分式或换元。','§8.3，印刷 182–190 页。',[
      ['先除后积分',m`求 \(\int\frac{x^2+2}{x-1}\,\mathrm dx\)。`,'做多项式除法，余项对应对数。',
        m`在 \(x\ne1\) 的各段，
\[
\tfrac{x^2+2}{x-1}=x+1+\tfrac3{x-1}.
\]
逐项积分为 \(\tfrac{x^2}{2}+x+3\ln|x-1|+C\)。两侧常数独立。`],
      ['重一次因子',m`求 \(\int\frac{2x-1}{x^2(x-1)}\,\mathrm dx\)。`,'按分母的三个幂次写出待定系数。',
        m`在 \(x\ne0,1\) 的每段，通分核验
\[
\tfrac{2x-1}{x^2(x-1)}=-\tfrac1x+\tfrac1{x^2}+\tfrac1{x-1}.
\]
积分得 \(-\ln|x|-\tfrac1x+\ln|x-1|+C\)。每个连通区间的常数独立。`],
      ['二次分母拆成导数和常数',m`求 \(\int\frac{3x+2}{x^2+2x+5}\,\mathrm dx\)。`,'先配方，再把分子拆成分母导数与常数。',
        m`令 \(Q=(x+1)^2+4>0\)，则 \(3x+2=\tfrac32Q'-1\)。全轴有
\[
I=\tfrac32\ln Q-\tfrac12\arctan(\tfrac{x+1}{2})+C.
\]
两项求导合为 \(\frac{\frac32Q'-1}{Q}\)，即原式。`],
      ['一次根式作新变量',m`求 \(\int\frac{\mathrm dx}{1+\sqrt{x-2}}\) 在 \(x>2\) 上的原函数。`,'代换后做一次除法。',
        m`令 \(t=\sqrt{x-2}>0\)，则 \(x=t^2+2\)，\(\mathrm dx=2t\,\mathrm dt\)。因此
\[
I=2\int(1-\tfrac1{1+t})\,\mathrm dt
=2\sqrt{x-2}-2\ln(1+\sqrt{x-2})+C.
\]`],
      ['跨半角正切的极点',m`求 \(\int\frac{\mathrm dx}{2+\sin x}\) 在全轴上的原函数。`,'半角正切的人为断点需要匹配两侧积分常数。',
        m`分母至少为 1。每个 \(J_k=((2k-1)\pi,(2k+1)\pi)\) 内，令 \(t=\tan(\tfrac x2)\)。代入并配平方，
\[\begin{aligned}
I&=\int\tfrac{\mathrm dt}{t^2+t+1}\\
&=\tfrac2{\sqrt3}\arctan(\tfrac{2t+1}{\sqrt3})+C_k.
\end{aligned}\]
取 \(C_k=\tfrac{2k\pi}{\sqrt3}\)。在相邻两段之间的点 \((2k+1)\pi\)，左右极限皆为 \(\tfrac{(2k+1)\pi}{\sqrt3}\)，用此值定义该点的 \(F\)。各段内部有 \(F'=\frac1{2+\sin x}\)。对接点两侧分别用中值定理，差商趋于 \(\frac12\)，即原式在接点的值。因此 \(F\) 在全轴为原函数，答案为 \(F+C\)。`],
    ]],
  ];
  for (const [id,title,hint,boundary,rows] of topics) {
    window.EXAM_FOCUS[id]={label:title,hint};
    window.REVIEW_TOPICS[id]={
      id,title,boundary,
      items:rows.map(([name,statement,guidance,exam],i)=>{
        const originalSource=id==='integralMethods'&&i===4;
        return {
          number:i+1,title:name,statement,guidance,exam,
          type:'calculation',
          solution:guidance+'\n\n'+exam,
          ...(originalSource?{source:'华师大第六版上册 §8.1 例 6，印刷第 171 页（PDF 第 184 页）。'}:{}),
          originalSource,
          verification:originalSource
            ?'题面、积分对象与所求和华师大第六版上册 §8.1 例 6 一致，列作原题；已核原函数两侧导数及 x=1 处差商。'
            :'自编，题目条件与推导已复核。',
        };
      }),
    };
  }
  for (const [topic,prefixes] of [
    ['integralMethods',['8.1:','8.2:']],
    ['rationalRadical',['8.3:','8.total:']],
  ]) {
    for (const [id,classification] of Object.entries(window.QUESTION_CLASSIFICATION)) {
      if (prefixes.some(prefix=>id.startsWith(prefix))) classification.topics.push(topic);
    }
  }
  (window.CHAPTER_REVIEW_TOPICS ||= {})[8]=topics.map(([id])=>id);
})();
