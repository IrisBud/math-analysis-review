(() => {
  const m=String.raw;
  const C='calculation', P='proof', M='mixed';
  const oldPages=['238','238','238–239','239','239–241','241','241','241–242'];
  const old = (n,options={}) => ({
    description:'原题与文件名标注第五版的《教材习题详解》§8.1 第 '+n+' 题对应（印刷 '+oldPages[n-1]+' 页）。'+
      (options.note || '按第六版题面重新推导。'),
    ...options,
  });
  const chen = item => '陈纪修第三版上册 §6.1 '+item+'（印刷 209 页，PDF 228 页）。';
  const basics = [
    [m`1-x+x^3-\frac1{\sqrt[3]{x^2}}`,
      m`x\ne0`,m`\sqrt[3]{x^2}=(\sqrt[3]{x})^2`,
      m`(x-\tfrac{x^2}{2})+\tfrac{x^4}{4}-3\sqrt[3]{x}`],
    [m`(x-\tfrac1{\sqrt x})^2`,m`x>0`,
      m`(x-\tfrac1{\sqrt x})^2=x^2-2\sqrt x+\tfrac1x`,
      m`\tfrac{x^3}{3}-\tfrac43x^{\frac{3}{2}}+\ln x`],
    [m`\frac1{\sqrt{2gx}}`,m`x>0`,
      m`\frac1{\sqrt{2gx}}=\frac1{\sqrt{2g}}x^{\frac{-1}{2}}`,
      m`\sqrt{\tfrac{2x}{g}}`],
    [m`(2^x+3^x)^2`,m`x\in\mathbb R`,
      m`(2^x+3^x)^2=4^x+2\cdot6^x+9^x`,
      m`\tfrac{4^x}{\ln4}+\tfrac{2\cdot6^x}{\ln6}+\tfrac{9^x}{\ln9}`],
    [m`\frac3{\sqrt{4-4x^2}}`,m`|x|<1`,
      m`\frac3{\sqrt{4-4x^2}}=\frac32\frac1{\sqrt{1-x^2}}`,
      m`\tfrac32\arcsin x`],
    [m`\frac{x^2}{3(1+x^2)}`,m`x\in\mathbb R`,
      m`\frac{x^2}{3(1+x^2)}=\frac13(1-\tfrac1{1+x^2})`,
      m`\tfrac13(x-\arctan x)`],
    [m`\tan^2x`,m`\cos x\ne0`,m`\tan^2x=\sec^2x-1`,m`\tan x-x`],
    [m`\sin^2x`,m`x\in\mathbb R`,m`\sin^2x=\frac{1-\cos2x}{2}`,m`\tfrac x2-\tfrac14\sin2x`],
    [m`\frac{\cos2x}{\cos x-\sin x}`,
      m`\cos x\ne\sin x`,m`\frac{\cos2x}{\cos x-\sin x}=\cos x+\sin x`,m`\sin x-\cos x`],
    [m`\frac{\cos2x}{\cos^2x\sin^2x}`,
      m`\sin x\cos x\ne0`,m`\frac{\cos2x}{\cos^2x\sin^2x}=\csc^2x-\sec^2x`,m`-\cot x-\tan x`],
    [m`10^t\cdot3^{2t}`,m`t\in\mathbb R`,m`10^t\cdot3^{2t}=90^t`,m`\tfrac{90^t}{\ln90}`],
    [m`\sqrt{x\sqrt{x\sqrt x}}`,m`x\ge0`,m`\sqrt{x\sqrt{x\sqrt x}}=x^{\frac{7}{8}}`,
      m`\tfrac8{15}x^{\frac{15}{8}}`],
    [m`\sqrt{\tfrac{1+x}{1-x}}+\sqrt{\tfrac{1-x}{1+x}}`,
      m`-1<x<1`,m`\frac{(1+x)+(1-x)}{\sqrt{1-x^2}}=\frac{2}{\sqrt{1-x^2}}`,m`2\arcsin x`],
    [m`(\cos x+\sin x)^2`,m`x\in\mathbb R`,
      m`(\cos x+\sin x)^2=1+\sin2x`,m`x-\tfrac12\cos2x`],
    [m`\cos x\cos2x`,m`x\in\mathbb R`,m`2\cos x\cos2x=\cos x+\cos3x`,
      m`\tfrac12\sin x+\tfrac16\sin3x`],
    [m`(e^x-e^{-x})^3`,m`x\in\mathbb R`,
      m`\begin{aligned}
&(e^x-e^{-x})^3\\
&=e^{3x}-3e^x+3e^{-x}-e^{-3x}
\end{aligned}`,
      m`\tfrac{e^{3x}+e^{-3x}}3-3(e^x+e^{-x})`],
    [m`\frac{2^{x+1}-5^{x-1}}{10^x}`,m`x\in\mathbb R`,
      m`\frac{2^{x+1}-5^{x-1}}{10^x}=2\cdot5^{-x}-\tfrac15\,2^{-x}`,
      m`-\tfrac{2\cdot5^{-x}}{\ln5}+\tfrac{2^{-x}}{5\ln2}`],
    [m`\frac{\sqrt{x^4+x^{-4}+2}}{x^3}`,m`x\ne0`,
      m`\sqrt{x^4+x^{-4}+2}=x^2+x^{-2}>0`,m`\ln|x|-\tfrac1{4x^4}`],
  ];
  const integral = (integrand,i) => m`\int \left[`+integrand+m`\right]\,\mathrm d`+(i===10?'t':'x');
  const exercise5 = basics.map(([f],i)=>'（'+(i+1)+'）'+m`\(`+integral(f,i)+m`\)`+
    (i===2?'，'+m`\(g>0\)`:'')).join('\n');
  const exercise5Exam = basics.map(([f,domain,algebra,primitive],i)=>{
    const conditions = '（'+(i+1)+'）在 '+m`\(`+domain+m`\)`+' 的每个连通区间内，';
    const last = i===0 ? m`因 \((3\sqrt[3]x)'=\tfrac1{\sqrt[3]{x^2}}\)（\(x\ne0\)），逐项积分得`
      : i===4 ? '使用反正弦的基本积分公式，得'
      : i===8 ? '原式约分后逐项积分，得'
      : i===12 ? '两个根式因分子、分母均为正可通成同一根式分母，得上式。用反正弦的公式，得'
      : i===17 ? m`故被积函数为 \(\tfrac1x+x^{-5}\)，逐项积分得`
      : '由基本积分公式及线性法则，得';
    const note = i===11 ? m`此处先在 \(x>0\) 逐项积分；所得函数在 \(0\) 的右导数也为 \(0\)，所以可包含该端点。` : '';
    const variable=i===10?'t':'x';
    const result=m`\[\begin{aligned}&\int f\,\mathrm d`+variable+m`\\
&=`+primitive+m`+C.\end{aligned}\]`;
    return [conditions,m`\[`+algebra+m`\]`,last,result,note].filter(Boolean).join('\n');
  }).join('\n\n');

  window.addTextbookQuestions('8.1','example',[
    [170,C,'多项式逐项积分',
      m`设 \(p(x)=a_0x^n+a_1x^{n-1}+\cdots+a_n\)，求 \(\int p(x)\,\mathrm dx\)。`,
      '利用线性法则，各幂的指数加一，再除以新的指数。',
      m`\(p\) 在 \(\mathbb R\) 上有定义。逐项使用 \((x^{j+1})'=(j+1)x^j\)（\(j\ge0\)），得到
\[
\begin{aligned}
&\int p(x)\,\mathrm dx\\
&=\sum_{j=0}^n\frac{a_jx^{n-j+1}}{n-j+1}+C.
\end{aligned}
\]
特别地，最低次项 \(a_n\) 的原函数是 \(a_nx\)。对右端求导即得 \(p(x)\)。`,
      m`求 \(\int(x^2-2)^3\,\mathrm dx\)。`,
      m`在 \(\mathbb R\) 上展开为 \(x^6-6x^4+12x^2-8\)。逐项积分得 \(\frac{x^7}{7}-\frac65x^5+4x^3-8x+C\)。`,
      {variant:chen('习题 1（6）')}],
    [171,C,'多项式除法与反正切',
      m`求 \(\int\frac{x^4+1}{x^2+1}\,\mathrm dx\)。`,
      '先用多项式除法把假分式写成整式与真分式之和。',
      m`对所有实数 \(x\)，\(x^2+1>0\)。由 \(x^4+1=(x^2+1)(x^2-1)+2\)，
\[
\begin{aligned}
&\frac{x^4+1}{x^2+1}=x^2-1+\tfrac2{x^2+1},\\
&\int\frac{x^4+1}{x^2+1}\,\mathrm dx\\
&\quad=\tfrac{x^3}3-x+2\arctan x+C.
\end{aligned}
\]
最后一项使用 \((\arctan x)'=(1+x^2)^{-1}\)。`,
      m`求 \(\int\frac{x^6+x^2+4}{x^2+1}\,\mathrm dx\)。`,
      m`分母恒正。令 \(t=x^2\)，由 \(t^3+t+4=(t+1)(t^2-t+2)+2\)，被积式为 \(x^4-x^2+2+\frac2{x^2+1}\)。逐项积分得 \(\frac{x^5}5-\frac{x^3}3+2x+2\arctan x+C\)。`],
    [171,C,'用平方和拆成基本积分',
      m`求 \(\int\frac{\mathrm dx}{\cos^2x\sin^2x}\)。`,
      '用正弦平方与余弦平方之和 1 替换分子，为两个分式分别消去一个因子。',
      m`在任何 \(\sin x\cos x\ne0\) 的区间内，
\[
\begin{aligned}
&\frac1{\cos^2x\sin^2x}=\csc^2x+\sec^2x,\\
&\int\frac{\mathrm dx}{\cos^2x\sin^2x}\\
&\quad=-\cot x+\tan x+C.
\end{aligned}
\]
跨过 \(\frac{k\pi}{2}\) 时须分开选积分常数。`,
      m`求 \(\int (2\csc^2x-\sec x\tan x)\,\mathrm dx\)。`,
      m`原式要求 \(\sin x\ne0,\cos x\ne0\)。由 \((-\cot x)'=\csc^2x\)、\((\sec x)'=\sec x\tan x\)，得 \(-2\cot x-\sec x+C\)，每个连通区间各有常数。`,
      {variant:chen('习题 1（5）')}],
    [171,C,'积化和差',
      m`求 \(\int\cos3x\sin x\,\mathrm dx\)。`,
      '先用积化和差把频率变为 4 和 2，注意低频正弦项的符号。',
      m`定义区间为 \(\mathbb R\)。由
\[
2\cos3x\sin x=\sin4x-\sin2x,
\]
分别积分得
\[
\begin{aligned}
&\int\cos3x\sin x\,\mathrm dx\\
&=-\tfrac18\cos4x+\tfrac14\cos2x+C.
\end{aligned}
\]`,
      m`求 \(\int\sin(2x)\sin(5x)\,\mathrm dx\)。`,
      m`在 \(\mathbb R\) 上用 \(\sin2x\sin5x=\tfrac12(\cos3x-\cos7x)\)。分别积分得 \(\tfrac16\sin3x-\tfrac1{14}\sin7x+C\)。`],
    [171,C,'指数项展开与底数换写',
      m`求 \(\int(10^x-10^{-x})^2\,\mathrm dx\)。`,
      '先平方并合并同底数的幂，再用指数积分公式。',
      m`对所有 \(x\in\mathbb R\)，
\[
\begin{aligned}
&(10^x-10^{-x})^2\\
&=10^{2x}+10^{-2x}-2.
\end{aligned}
\]
由于 \((10^{2x})'=2\ln10\cdot10^{2x}\)，而 \((10^{-2x})'=-2\ln10\cdot10^{-2x}\)，故
\[
\begin{aligned}
&\int(10^x-10^{-x})^2\,\mathrm dx\\
&=\tfrac{10^{2x}-10^{-2x}}{2\ln10}-2x+C.
\end{aligned}
\]`,
      m`计算 \(\int(2^{3x}+5^{1-2x})\,\mathrm dx\)，并求其中过点 \((0,0)\) 的原函数。`,
      m`在 \(\mathbb R\) 上，\(2^{3x}=8^x\)，\(5^{1-2x}=5\cdot25^{-x}\)。积分得 \(F(x)=\frac{8^x}{\ln8}-\frac{5\cdot25^{-x}}{\ln25}+C\)。由 \(F(0)=0\) 得 \(C=-\frac1{\ln8}+\frac5{\ln25}\)。`],
    [171,C,'跨绝对值分界点的原函数',
      m`求 \(\int|x-1|\,\mathrm dx\)。`,
      '两段分别积分，再让原函数在分界点对上；最后要验分界点的导数。',
      m`若 \(x\ge1\)，被积函数为 \(x-1\)，取原函数 \(\frac12(x-1)^2+C_+\)。若 \(x<1\)，被积函数为 \(1-x\)，取 \(-\frac12(x-1)^2+C_-\)。在整个实轴上可导要求在 1 连续，故 \(C_+=C_-=C\)。写成
\[
F(x)=\tfrac12(x-1)|x-1|+C .
\]
当 \(h\ne0\) 时 \(\frac{F(1+h)-F(1)}h=\frac12|h|\to0\)，故 \(F'(1)=0\)。在其余点直接对两段求导，均得 \(|x-1|\)。所以 \(F\) 是所求不定积分。`,
      m`求在 \(\mathbb R\) 上的 \(\int |x|(x+1)\,\mathrm dx\)，要求原函数在 0 取值 2。`,
      m`若 \(x>0\)，积分为 \(\frac{x^3}{3}+\frac{x^2}{2}+C_+\)。若 \(x<0\)，积分为 \(-\frac{x^3}{3}-\frac{x^2}{2}+C_-\)。连续性和点值给 \(C_+=C_-=2\)。两侧的差商分别为 \(\pm(\frac{h^2}{3}+\frac h2)\)，都趋于 0，故拼接点的导数也等于被积函数值。`],
  ]);

  window.addTextbookQuestions('8.1','exercise',[
    [172,P,'求导与求不定积分的顺序',
      m`验证（1）\(\int f'(x)\,\mathrm dx=f(x)+C\)，（2）\(\int\mathrm df(x)=f(x)+C\)，并与本节公式（3）、（4）相比较。`,
      '先求导再求原函数，原来的常数已消失。先求原函数再求导时，新出现的常数也被消去。',
      m`（1）若 \(f\) 在区间 \(I\) 可导，则 \((f+C)'=f'\)。由同一区间上原函数只差常数，
\[
\int f'(x)\,\mathrm dx=f(x)+C .
\]
对照（3）：若 \(F'=f\)，则 \(\big[\int f(x)\,\mathrm dx\big]'=(F+C)'=f(x)\)。积分在后时保留任意常数，求导在后时常数被消去。

（2）由微分定义 \(\mathrm df(x)=f'(x)\,\mathrm dx\)，所以
\[
\begin{aligned}
&\int\mathrm df(x)=\int f'(x)\,\mathrm dx\\
&\quad=f(x)+C.
\end{aligned}
\]
对照（4）：若 \(F'=f\)，则 \(\mathrm d\big(\int f(x)\,\mathrm dx\big)=\mathrm d(F+C)=f(x)\,\mathrm dx\)，所得为微分形式。`,
      m`设 \(F,G\) 在 \(\mathbb R\) 可导，且 \(\mathrm dF=\mathrm dG\)、\(F(0)=G(0)\)。证明两函数相同。`,
      m`微分相等说明 \(F'=G'\)，故 \((F-G)'=0\)。任意两点间可用拉格朗日定理，得到 \(F-G\) 的两点值相等，因此它是常函数。其值为 \(F(0)-G(0)=0\)，故 \(F=G\)。`,old(1)],
    [172,C,'由切线斜率与过点求曲线',
      m`求曲线 \(y=f(x)\)，使任一点 \((x,y)\) 的切线斜率等于 \(2x\)，且曲线过 \((2,5)\)。`,
      '切线斜率就是导数，过点条件给积分常数。',
      m`题设给出 \(f'(x)=2x\)，故在 \(\mathbb R\) 上
\[
f(x)=\int2x\,\mathrm dx=x^2+C .
\]
由 \(f(2)=5\) 得 \(4+C=5\)，即 \(C=1\)。所求 \(y=x^2+1\)，它满足斜率和过点两条条件。`,
      m`求曲线 \(y=f(x)\)，使任一点处的切线斜率为 \(x^2\)，并经过 \((3,2)\)。`,
      m`有 \(f'(x)=x^2\)，所以 \(f(x)=\frac{x^3}{3}+C\)。代入 \(2=f(3)=9+C\)，得 \(C=-7\)。故 \(y=\frac{x^3}{3}-7\)，求导和代点均符合条件。`,old(2,{variant:chen('例 6.1.8')})],
    [172,P,'分界点用差商验证原函数',
      m`验证 \(F(x)=\frac{x^2}{2}\operatorname{sgn}x\) 是 \(|x|\) 在 \(\mathbb R\) 上的一个原函数。`,
      '分别在正负两边求导，再用零点差商补上分段计算未覆盖的点。',
      m`当 \(x>0\) 时，\(F(x)=\frac12x^2\)，故 \(F'(x)=x=|x|\)。当 \(x<0\) 时，\(F(x)=-\frac12x^2\)，故 \(F'(x)=-x=|x|\)。又 \(F(0)=0\) 且
\[
\begin{aligned}
&\frac{F(h)-F(0)}h\\
&=\tfrac h2\operatorname{sgn}h\\
&=\tfrac{|h|}2\longrightarrow0.
\end{aligned}
\]
因此 \(F'(0)=0=|0|\)，三种情形合并得 \(F'=|x|\) 在全实轴成立。`,
      m`确定实数 \(a,b\)，使 \(F(x)=a|x|+bx^2\) 可作 \(2x\) 在 \(\mathbb R\) 上的原函数。`,
      m`对 \(x>0\)，有 \(F'(x)=a+2bx\)。令它恒等于 \(2x\)，比较常数和一次项，得 \(a=0,\ b=1\)。代回 \(F=x^2\)，其导数在整个实轴都等于 \(2x\)，满足要求。`,old(3)],
    [172,P,'第一类间断点阻碍原函数存在',
      '说明含第一类间断点的函数在包含该间断点的区间上不能有原函数。',
      '若存在原函数，连接间断点和附近一点，用拉格朗日公式把差商写成中间点的函数值。',
      m`设 \(c\) 为 \(f\) 的第一类间断点。若 \(f(c)\) 没有定义，则 \(F'=f\) 已无法在包含 \(c\) 的区间处处成立。若 \(f(c)\) 有定义，反设区间上有原函数 \(F\)，则 \(F\) 可导。

对足够小的 \(h\ne0\)，\(F\) 在以 \(c,c+h\) 为端点的闭段连续且内部可导。由拉格朗日中值定理，
\[
\begin{aligned}
&\frac{F(c+h)-F(c)}h\\
&=F'(\xi_h)=f(\xi_h).
\end{aligned}
\]
当 \(h\to0^+\) 时，\(c<\xi_h<c+h\)，所以右差商趋于 \(f(c+)\)。当 \(h\to0^-\) 时，\(c+h<\xi_h<c\)，左差商趋于 \(f(c-)\)。因 \(F'(c)\) 存在且为 \(f(c)\)，必有
\[
f(c-)=f(c+)=f(c).
\]
这与 \(c\) 为第一类间断点矛盾。`,
      m`令 \(g(x)=2x\)（\(x\ne1\)），而 \(g(1)=7\)。求 \(g\) 在区间 \((0,2)\) 上的原函数，或说明不存在。`,
      m`若 \(F'=g\)，则在两子区间分别有 \(F=x^2+C_-,\ F=x^2+C_+\)。连续性在 1 强迫 \(C_-=C_+\)，从而全区间的 \(F=x^2+C\)，故 \(F'(1)=2\)。但 \(g(1)=7\)，矛盾，因此无原函数。`,old(4)],
    [172,C,'化为基本积分的十八个小问',
      '逐项求不定积分。不同连通区间上的积分常数分别选取。\n'+exercise5,
      '先列实定义区间，再做平方展开、积化和差、约分、合并同底数幂或根式化简。只使用线性法则与基本积分公式。',
      '每一小问以 f 表示该小问的被积函数。\n\n'+exercise5Exam,
      m`求 \(\int(x+\frac1x)^2\,\mathrm dx\)。`,
      m`在 \(x\ne0\) 的各个区间，展开得 \(x^2+2+x^{-2}\)，逐项积分得 \(\frac{x^3}3+2x-\frac1x+C\)。跨过 0 时常数分开。`,old(5,{variant:chen('习题 1（7）')})],
    [172,C,'跨分界点拼接积分',
      m`求（1）\(\int e^{-|x|}\,\mathrm dx\)；（2）\(\int|\sin x|\,\mathrm dx\)。取定义在全实轴上的原函数。`,
      '积分常数由分界点连续性串联。正弦绝对值要在每个整数倍的 π 处拼接。',
      m`（1）先令原函数在 0 处取 0。两段分别积分得到
\[
F(x)=\begin{cases}e^x-1,&x<0,\\1-e^{-x},&x\ge0.\end{cases}
\]
非零点求导为 \(e^{-|x|}\)。当 \(h\to0^-\) 时，\(\frac{F(h)}h=\frac{e^h-1}h\to1\)；当 \(h\to0^+\) 时，\(\frac{F(h)}h=\frac{e^{-h}-1}{-h}\to1\)。故 \(F'(0)=1=e^0\)，所求为 \(F(x)+C\)。

（2）令整数 \(k\) 由 \(k\pi\le x<(k+1)\pi\) 确定。区间内部 \(|\sin x|=(-1)^k\sin x\)，故原函数可写为 \(-(-1)^k\cos x+C_k\)。在 \(k\pi\) 两侧的表达式相接要求
\[
C_{k-1}+1=C_k-1,
\]
即 \(C_k=C_{k-1}+2\)。因此其中一个全轴原函数为
\[
G(x)=2k+1-(-1)^k\cos x .
\]
在 \(k\pi\) 处 \(G(k\pi)=2k\)。对充分小的 \(h\ne0\)，由左右两段分别得
\[
\begin{aligned}
&G(k\pi+h)-G(k\pi)\\
&=\operatorname{sgn}(h)(1-\cos h).
\end{aligned}
\]
除以 \(h\) 后为 \(\frac{1-\cos h}{|h|}\to0\)，故 \(G'(k\pi)=|\sin k\pi|=0\)。所以 \(\int|\sin x|\,\mathrm dx=G(x)+C\)。`,
      m`求全实轴上 \(\int (1+|x|)\,\mathrm dx\) 中满足 \(F(1)=0\) 的原函数。`,
      m`\(\frac12x|x|\) 在非零点导数为 \(|x|\)，而在 0 的差商为 \(\frac12|h|\to0\)，故全轴有 \(F(x)=x+\frac12x|x|+C\)。代入 \(F(1)=0\) 得 \(C=-\frac32\)。`,
      old(6,{note:'旧资料第（2）问的相邻半周期拼接需推广到每个整数倍的圆周率，故给出随区间调整的常数并验拼接点可导。'})],
    [172,C,'反函数的值域确定求解区间',
      m`设 \(f'(\arctan x)=x^2\) 对一切实数 \(x\) 成立，求 \(f\)。`,
      '让自变量真正进入导数括号，并先划定它能取到的区间。',
      m`令 \(t=\arctan x\)，则 \(t\in(-\frac\pi2,\frac\pi2)\)，且 \(x=\tan t\)。所以
\[
f'(t)=\tan^2t=\sec^2t-1.
\]
在上述区间内求原函数得到 \(f(t)=\tan t-t+C\)，即
\[
\begin{aligned}
&f(x)=\tan x-x+C,\\
&|x|<\tfrac\pi2.
\end{aligned}
\]
题设的导数等式只涉及这个区间。`,
      m`设 \(f'(\sqrt x)=x+1\)（\(x>0\)），\(f(1)=0\)，求 \(f(t)\) 在 \(t>0\) 的表达式。`,
      m`令 \(t=\sqrt x>0\)，则 \(x=t^2\)，故 \(f'(t)=t^2+1\)。积分得 \(f(t)=\frac{t^3}{3}+t+C\)。用 \(f(1)=0\) 得 \(C=-\frac43\)。`,
      old(7,{note:'明确反正切值域，结论写在题设真正约束的区间。'})],
    [172,M,'第二类间断点的两个方向',
      '举例说明含第二类间断点的函数可能有原函数，也可能没有原函数。',
      '有原函数的例子可先构造可导的函数，再观察其导数的振荡。无原函数的例子可让假定存在的原函数在间断点没有有限差商。',
      m`有原函数的例子。令 \(F(0)=0\)，当 \(x\ne0\) 时 \(F(x)=x^2\sin(\tfrac1x)\)。零点差商 \(h\sin(\tfrac1h)\to0\)，故 \(F'(0)=0\)。非零处
\[
F'(x)=2x\sin(\tfrac1x)-\cos(\tfrac1x).
\]
沿 \(x_n=\frac1{2n\pi}\to0^+\) 值为 \(-1\)，沿 \(y_n=\frac1{(2n+1)\pi}\to0^+\) 值为 \(1\)。故 \(F'\) 在 0 无右极限，0 为第二类间断点，而 \(F\) 是它的原函数。

无原函数的例子。令 \(g(0)=0\)，当 \(x\ne0\) 时 \(g(x)=\frac1{|x|}\)。它在 0 无有限右极限。若 \(G'=g\) 在含 0 的开区间成立，则对充分小的 \(h>0\)，在 \([0,h]\) 上由拉格朗日中值定理有某 \(\xi_h\in(0,h)\)，使
\[
\begin{aligned}
&\frac{G(h)-G(0)}h\\
&=g(\xi_h)=\tfrac1{\xi_h}>\tfrac1h.
\end{aligned}
\]
右差商因此趋于正无穷，矛盾于 \(G'(0)=g(0)=0\)。故这样的 \(g\) 没有穿过 0 的原函数。`,
      m`设 \(F(0)=0\)，非零点 \(F(x)=|x|^3\sin(\frac1{x^2})\)。验证 \(F'(0)\) 存在，并判定 \(F'\) 在 0 的间断类型。`,
      m`差商绝对值不超过 \(|x|^2\)，因此 \(F'(0)=0\)。对 \(x>0\)，\(F'(x)=3x^2\sin(\frac1{x^2})-2\cos(\frac1{x^2})\)。取 \(x_n=(2n\pi)^{\frac{-1}{2}}\) 与 \(y_n=((2n+1)\pi)^{\frac{-1}{2}}\)，相应导数分别为 \(-2,2\)，故无右极限，是第二类间断点。负半轴同样可逐点求导，\(F\) 在全轴可导。`,
      old(8,{note:'有原函数的例子与旧资料对应。无原函数的例子改用可直接由拉格朗日中值定理验证的函数。'})],
  ]);
})();
