(() => {
  const m=String.raw;
  const C='calculation', P='proof';
  const oldPages=['242–245','246–247','247','247–248','248','248–249','249'];
  const source = (n, note='') => ({
    description:'按第六版题面作答。对照文件名标注第五版的《教材习题详解》§8.2 第 '+n+' 题，印刷 '+oldPages[n-1]+' 页。'+note,
  });
  const data=[
    [m`\cos(3x+4)`,'全实轴',m`u=3x+4,\ \mathrm du=3\,\mathrm dx`,
      m`\tfrac13\int\cos u\,\mathrm du`,m`\tfrac13\sin(3x+4)`],
    [m`xe^{2x^2}`,'全实轴',m`u=2x^2,\ \mathrm du=4x\,\mathrm dx`,
      m`\tfrac14\int e^u\,\mathrm du`,m`\tfrac14e^{2x^2}`],
    [m`\frac1{2x+1}`,m`\(x\ne-\frac12\) 的各连通区间`,
      m`u=2x+1,\ \mathrm du=2\,\mathrm dx`,m`\tfrac12\int\tfrac{\mathrm du}{u}`,m`\tfrac12\ln|2x+1|`],
    [m`(1+x)^n`,m`\(x>-1\)（一般实指数）`,m`u=1+x,\ \mathrm du=\mathrm dx`,
      m`\int u^n\,\mathrm du`,
      m`\begin{cases}\tfrac{(1+x)^{n+1}}{n+1},&n\ne-1,\\[2pt]\ln(1+x),&n=-1\end{cases}`,
      m`若 \(n\) 是非负整数，第一式作为多项式在全实轴成立。若为负整数，\(x\ne-1\) 时逐区间使用，\(n=-1\) 时写作 \(\ln|1+x|+C\)。若 \(n=\tfrac pq\) 为既约有理数且 \(q\) 为奇数，在 \(x<-1\) 可按实的 \(q\) 次根定义幂，仍有 \((u^{n+1})'=(n+1)u^n\)，故同一幂式有效。零底数若属定义域且 \(n>0\)，所得原函数在该端点的内侧导数为 0。`],
    [m`\tfrac1{\sqrt{3-x^2}}+\tfrac1{\sqrt{1-3x^2}}`,m`\(|x|<\tfrac1{\sqrt3}\)`,
      m`u=\tfrac{x}{\sqrt3},\quad v=\sqrt3\,x`,
      m`\int\tfrac{\mathrm du}{\sqrt{1-u^2}}
        +\tfrac1{\sqrt3}\int\tfrac{\mathrm dv}{\sqrt{1-v^2}}`,
      m`\arcsin(\tfrac{x}{\sqrt3})+\tfrac1{\sqrt3}\arcsin(\sqrt3x)`,
      m`第一项由 \(\mathrm dx=\sqrt3\,\mathrm du\) 消去提出的根号系数，第二项有 \(\mathrm dx=\frac1{\sqrt3}\,\mathrm dv\)。`],
    [m`2^{2x+3}`,'全实轴',m`u=2x+3,\ \mathrm du=2\,\mathrm dx`,
      m`\tfrac12\int 2^u\,\mathrm du`,m`\tfrac{2^{2x+3}}{2\ln2}`],
    [m`\sqrt{8-3x}`,m`\(x<\frac83\)`,m`u=8-3x,\ \mathrm du=-3\,\mathrm dx`,
      m`-\tfrac13\int u^{\frac12}\,\mathrm du`,m`-\tfrac29(8-3x)^{\frac32}`,
      m`可延到 \(x=\frac83\)，原函数在该端点的左导数为 0。`],
    [m`\frac1{\sqrt[3]{7-5x}}`,m`\(x\ne\frac75\) 的各连通区间`,
      m`u=7-5x,\ \mathrm du=-5\,\mathrm dx`,
      m`-\tfrac15\int\tfrac{\mathrm du}{\sqrt[3]u}`,m`-\tfrac3{10}(\sqrt[3]{7-5x})^2`,
      m`\(\big((\sqrt[3]u)^2\big)'=\frac{2}{3\sqrt[3]u}\) 对正、负非零 \(u\) 都成立。`],
    [m`x\sin(x^2)`,'全实轴',m`u=x^2,\ \mathrm du=2x\,\mathrm dx`,
      m`\tfrac12\int\sin u\,\mathrm du`,m`-\tfrac12\cos(x^2)`],
    [m`\frac1{\sin^2(2x+\frac\pi4)}`,m`\(\sin(2x+\frac\pi4)\ne0\) 的各连通区间`,
      m`u=2x+\tfrac\pi4,\ \mathrm du=2\,\mathrm dx`,m`\tfrac12\int\csc^2u\,\mathrm du`,
      m`-\tfrac12\cot(2x+\tfrac\pi4)`],
    [m`\frac1{1+\cos x}`,m`\(x\ne(2k+1)\pi\) 的各连通区间`,
      m`u=\tfrac x2,\quad 1+\cos x=2\cos^2u`,
      m`\int\sec^2u\,\mathrm du`,m`\tan(\tfrac x2)`],
    [m`\frac1{1+\sin x}`,m`\(\sin x\ne-1\) 的各连通区间`,
      m`u=\tfrac x2-\tfrac\pi4,\quad 1+\sin x=2\cos^2u`,
      m`\int\sec^2u\,\mathrm du`,m`\tan(\tfrac x2-\tfrac\pi4)`],
    [m`\csc x`,m`\(x\notin\pi\mathbb Z\) 的各连通区间`,
      m`u=\csc x-\cot x,\quad u'=\csc x\,u`,
      m`\int\tfrac{\mathrm du}{u}`,m`\ln|\csc x-\cot x|`,
      m`\(u\ne0\) 因为 \((\csc x-\cot x)(\csc x+\cot x)=1\)。`],
    [m`\frac{x}{\sqrt{1-x^2}}`,m`\(|x|<1\)`,m`u=1-x^2,\ \mathrm du=-2x\,\mathrm dx`,
      m`-\tfrac12\int u^{-\frac12}\,\mathrm du`,m`-\sqrt{1-x^2}`],
    [m`\frac{x}{4+x^4}`,'全实轴',m`u=x^2,\ \mathrm du=2x\,\mathrm dx`,
      m`\tfrac12\int\tfrac{\mathrm du}{4+u^2}`,m`\tfrac14\arctan(\tfrac{x^2}{2})`],
    [m`\frac1{x\ln x}`,m`\(x>0,\ x\ne1\) 的各连通区间`,m`u=\ln x,\ \mathrm du=\tfrac{\mathrm dx}{x}`,
      m`\int\tfrac{\mathrm du}{u}`,m`\ln|\ln x|`],
    [m`\frac{x^4}{(1-x^5)^3}`,m`\(x\ne1\) 的各连通区间`,
      m`u=1-x^5,\ \mathrm du=-5x^4\,\mathrm dx`,
      m`-\tfrac15\int u^{-3}\,\mathrm du`,m`\tfrac1{10(1-x^5)^2}`],
    [m`\frac{x^3}{x^8-2}`,m`\(x\ne\pm 2^{\frac18}\) 的各连通区间`,
      m`u=x^4,\ \mathrm du=4x^3\,\mathrm dx`,
      m`\tfrac14\int\tfrac{\mathrm du}{u^2-2}`,
      m`\tfrac1{8\sqrt2}\ln\left|\tfrac{x^4-\sqrt2}{x^4+\sqrt2}\right|`,
      m`最后把 \(u^2-2\) 拆为 \((u-\sqrt2)(u+\sqrt2)\)，应用本节例 4。`],
    [m`\frac1{x(1+x)}`,m`\(x\ne0,-1\) 的各连通区间`,
      m`u=\tfrac{x}{1+x},\quad \mathrm du=\tfrac{\mathrm dx}{(1+x)^2}`,
      m`\int\tfrac{\mathrm du}{u}`,m`\ln\left|\tfrac{x}{1+x}\right|`],
    [m`\cot x`,m`\(x\notin\pi\mathbb Z\) 的各连通区间`,
      m`u=\sin x,\ \mathrm du=\cos x\,\mathrm dx`,m`\int\tfrac{\mathrm du}{u}`,m`\ln|\sin x|`],
    [m`\cos^5x`,'全实轴',m`u=\sin x,\ \cos^4x=(1-u^2)^2`,
      m`\int(1-2u^2+u^4)\,\mathrm du`,m`\sin x-\tfrac23\sin^3x+\tfrac15\sin^5x`],
    [m`\frac1{\sin x\cos x}`,m`\(\sin x\cos x\ne0\) 的各连通区间`,
      m`u=\tan x,\quad \mathrm du=\sec^2x\,\mathrm dx`,
      m`\int\tfrac{\mathrm du}{u}`,m`\ln|\tan x|`],
    [m`\frac1{e^x+e^{-x}}`,'全实轴',m`u=e^x,\ \mathrm du=e^x\,\mathrm dx`,
      m`\int\tfrac{\mathrm du}{1+u^2}`,m`\arctan(e^x)`,
      m`先把原分式分子、分母同乘 \(e^x>0\)。`],
    [m`\frac{2x-3}{x^2-3x+8}`,'全实轴',
      m`u=(x-\tfrac32)^2+\tfrac{23}{4}>0`,
      m`\int\tfrac{\mathrm du}{u}`,m`\ln(x^2-3x+8)`,
      m`这里 \(\mathrm du=(2x-3)\,\mathrm dx\)。`],
    [m`\frac{x^2+2}{(x+1)^3}`,m`\(x\ne-1\) 的各连通区间`,
      m`u=x+1,\quad x^2+2=u^2-2u+3`,
      m`\int(u^{-1}-2u^{-2}+3u^{-3})\,\mathrm du`,
      m`\ln|x+1|+\tfrac2{x+1}-\tfrac3{2(x+1)^2}`],
    [m`\frac1{\sqrt{x^2+a^2}}`,'全实轴',
      m`S=\sqrt{x^2+a^2},\quad u=x+S>0`,
      m`\int\tfrac{\mathrm du}{u}`,m`\ln(x+\sqrt{x^2+a^2})`,
      m`\(u'=1+\frac xS=\frac uS\)，所以 \(\frac{\mathrm dx}{S}=\frac{\mathrm du}{u}\)。`],
    [m`\frac1{(x^2+a^2)^{\frac32}}`,'全实轴',
      m`x=a\tan t,\quad |t|<\tfrac\pi2`,
      m`\tfrac1{a^2}\int\cos t\,\mathrm dt`,m`\tfrac{x}{a^2\sqrt{x^2+a^2}}`,
      m`\(\mathrm dx=a\sec^2t\,\mathrm dt\)，且根式为 \(a\sec t\)。回代 \(\sin t=\frac{x}{\sqrt{x^2+a^2}}\)。`],
    [m`\frac{x^5}{\sqrt{1-x^2}}`,m`\(|x|<1\)`,
      m`\begin{aligned}
&u=1-x^2,\\
&x^5\,\mathrm dx=-\tfrac12(1-u)^2\,\mathrm du
\end{aligned}`,
      m`-\tfrac12\int(1-u)^2u^{-\frac12}\,\mathrm du`,
      m`-\sqrt u+\tfrac23u^{\frac32}-\tfrac15u^{\frac52}`,
      m`式中 \(u=1-x^2\)，对应原式的全部实定义区间。`],
    [m`\frac{\sqrt x}{1-\sqrt[3]x}`,m`\(x>0,\ x\ne1\) 的各连通区间`,
      m`x=t^6,\quad t>0,\quad \mathrm dx=6t^5\,\mathrm dt`,
      m`6\int\tfrac{t^8}{1-t^2}\,\mathrm dt`,
      m`\begin{aligned}
      &-6(\tfrac{t^7}7+\tfrac{t^5}5+\tfrac{t^3}3+t)\\
      &\quad+3\ln\left|\tfrac{1+t}{1-t}\right|
      \end{aligned}`,
      m`用 \(t^8=(t^2-1)(t^6+t^4+t^2+1)+1\) 完成长除，分式余项按平方差积分。回代 \(t=\sqrt[6]x\)。在 \(x=0\) 可按单侧导数延拓。`],
    [m`\frac{\sqrt{x+1}-1}{\sqrt{x+1}+1}`,m`\(x>-1\)`,
      m`t=\sqrt{x+1},\quad \mathrm dx=2t\,\mathrm dt`,
      m`\int(2t-4+\tfrac4{t+1})\,\mathrm dt`,
      m`\begin{aligned}
&(x+1)-4\sqrt{x+1}\\
&\quad+4\ln(1+\sqrt{x+1})
\end{aligned}`,
      m`分式恒等变形为 \(\frac{2t(t-1)}{t+1}=2t-4+\frac4{t+1}\)。在 \(x=-1\) 可延拓，右导数等于原式在端点的值 \(-1\)。`],
    [m`x(1-2x)^{99}`,'全实轴',
      m`\begin{aligned}
&u=1-2x,\\
&x\,\mathrm dx=-\tfrac14(1-u)\,\mathrm du
\end{aligned}`,
      m`-\tfrac14\int(u^{99}-u^{100})\,\mathrm du`,
      m`\tfrac{(1-2x)^{101}}{404}-\tfrac{(1-2x)^{100}}{400}`],
    [m`\frac1{x(1+x^n)}`,m`\(x\ne0,\ 1+x^n\ne0\) 的各连通区间`,
      m`\tfrac1{x(1+x^n)}=\tfrac1x-\tfrac{x^{n-1}}{1+x^n}`,
      m`\int\tfrac{\mathrm dx}x-\tfrac1n\int\tfrac{\mathrm du}u`,
      m`\ln|x|-\tfrac1n\ln|1+x^n|`,
      m`上式用正整数 \(n\) 及 \(u=1+x^n\)。若自然数约定包含 0，则 \(n=0\) 时原式为 \(\frac1{2x}\)，积分为 \(\frac12\ln|x|+C\)。`],
    [m`\frac{x^{2n-1}}{1+x^n}`,m`\(n\ne0\) 时幂函数可按实数求导且 \(1+x^n\ne0\) 的区间`,
      m`u=x^n,\quad \mathrm du=nx^{n-1}\,\mathrm dx`,
      m`\tfrac1n\int\tfrac{u}{1+u}\,\mathrm du`,
      m`\tfrac1n(x^n-\ln|1+x^n|)`,
      m`用 \(\frac u{1+u}=1-\frac1{1+u}\)。若 \(n=0\)，则原式为 \(\frac1{2x}\)，直接得 \(\frac12\ln|x|+C\)（\(x\ne0\)）。若 \(n\) 是正整数，除分母为零处外可在整个实轴逐区间使用；一般实指数可在 \(x>0\) 计算。`],
    [m`\frac1{x\ln x\,\ln\ln x}`,m`\(x>1,\ x\ne e\) 的各连通区间`,
      m`u=\ln\ln x,\quad \mathrm du=\tfrac{\mathrm dx}{x\ln x}`,
      m`\int\tfrac{\mathrm du}u`,m`\ln|\ln\ln x|`],
    [m`\frac{\ln(2x)}{x\ln(4x)}`,m`\(x>0,\ x\ne\frac14\) 的各连通区间`,
      m`u=\ln(4x),\quad \ln(2x)=u-\ln2`,
      m`\int(1-\tfrac{\ln2}{u})\,\mathrm du`,
      m`\ln(4x)-\ln2\ln|\ln(4x)|`],
    [m`\frac1{x^4\sqrt{x^2-1}}`,m`\(|x|>1\) 的两支`,
      m`x=\sigma\sec t,\quad 0<t<\tfrac\pi2`,
      m`\sigma\int\cos^3t\,\mathrm dt`,
      m`w-\tfrac13w^3`,
      m`\(\sigma=\operatorname{sgn}x\) 在每支固定。再用 \(u=\sin t\)，得 \(\sigma(u-\frac{u^3}3)\)。回代 \(w=\sigma u=\frac{\sqrt{x^2-1}}x\)。`],
  ];
  const draw = tex => m`\[`+tex+m`\]`;
  const withConstant = tex => tex.includes(m`\end{aligned}`)
    ? tex.replace(m`\end{aligned}`,m`+C\end{aligned}`)
    : tex+'+C';
  const statement1=data.map(([f],i)=>
    '（'+(i+1)+'）'+m`\(\int {`+f+m`}\,\mathrm dx\)`+
    (i===25||i===26?'（'+m`\(a>0\)`+'）':'')).join('\n');
  const exam1=data.map(([,domain,change,reduced,result,note],i)=>
    ['（'+(i+1)+'）在'+domain+'上计算。',draw(change),'原积分化为',draw(reduced),
      '所以一个通式为', draw(withConstant(result)),note].filter(Boolean).join('\n')).join('\n\n');

  window.addTextbookQuestions('8.2','exercise',[
    [179,C,'三十六个换元积分',
      '应用换元法求下列积分。在不同连通区间分别取积分常数。\n'+statement1,
      '先确定实定义区间，写出新变量及微分。凑微分直接验证链式法则，代入换元时选一一对应的分支并回代。',
      exam1,
      m`求 \(\int\frac{x\tan\sqrt{1+x^2}}{\sqrt{1+x^2}}\,\mathrm dx\)，写明适用区间。`,
      m`令 \(u=\sqrt{1+x^2}\ge1\)，则 \(\mathrm du=\frac{x}{\sqrt{1+x^2}}\,\mathrm dx\)，原积分化为 \(\int\tan u\,\mathrm du=-\ln|\cos u|+C\)。回代后，在 \(\cos(\sqrt{1+x^2})\ne0\) 的每个连通区间独立取常数。换元使用链式法则，所以在含 \(x=0\) 的区间也有效。`,
      {...source(1),variant:'陈纪修《数学分析》第三版上册 §6.2 习题 1（19），印刷第 221 页（PDF 第 240 页）。补写各定义区间。'}],
    [180,C,'十个分部积分',
      m`应用分部积分求下列各式。
（1）\(\int\arcsin x\,\mathrm dx\)。
（2）\(\int\ln x\,\mathrm dx\)。
（3）\(\int x^2\cos x\,\mathrm dx\)。
（4）\(\int\frac{\ln x}{x^3}\,\mathrm dx\)。
（5）\(\int(\ln x)^2\,\mathrm dx\)。
（6）\(\int x\arctan x\,\mathrm dx\)。
（7）\(\int\left(\ln(\ln x)+\frac1{\ln x}\right)\,\mathrm dx\)。
（8）\(\int(\arcsin x)^2\,\mathrm dx\)。
（9）\(\int\sec^3x\,\mathrm dx\)。
（10）\(\int\sqrt{x^2\pm a^2}\,\mathrm dx\)（\(a>0\)）。`,
      '写清 u、dv 和分部后的剩余积分。遇到原积分回到等式右侧，就先移项再除系数。',
      m`（1）在 \(|x|<1\) 取 \(u=\arcsin x,\ v=x\)。分部后计算
\[\begin{aligned}
&\int\arcsin x\,\mathrm dx\\
&=x\arcsin x-\int\tfrac{x}{\sqrt{1-x^2}}\,\mathrm dx\\
&=x\arcsin x+\sqrt{1-x^2}+C .
\end{aligned}\]
可连续延伸到 \(x=\pm1\)，用中值定理验证相应内侧导数等于 \(\arcsin(\pm1)\)。

（2）在 \(x>0\) 取 \(u=\ln x,\ v=x\)，即 \(\mathrm du=x^{-1}\mathrm dx\)。
\[
\begin{aligned}
&\int\ln x\,\mathrm dx\\
&=x\ln x-\int 1\,\mathrm dx\\&=x\ln x-x+C.
\end{aligned}
\]

（3）在全实轴，第一次取 \(u=x^2,\ v=\sin x\)，第二次对剩余积分取 \(u=x,\ v=-\cos x\)：
\[
\begin{aligned}
&\int x^2\cos x\,\mathrm dx\\
&=x^2\sin x-2\int x\sin x\,\mathrm dx,\\
&\int x\sin x\,\mathrm dx\\
&=-x\cos x+\sin x+C .
\end{aligned}
\]
故所求为 \(x^2\sin x+2x\cos x-2\sin x+C\)。

（4）在 \(x>0\) 取 \(u=\ln x,\ v=-\frac1{2x^2}\)。分部后
\[\begin{aligned}
\int\tfrac{\ln x}{x^3}\,\mathrm dx
&=-\tfrac{\ln x}{2x^2}+\tfrac12\int x^{-3}\,\mathrm dx\\
&=-\tfrac{2\ln x+1}{4x^2}+C .
\end{aligned}\]

（5）在 \(x>0\) 取 \(u=(\ln x)^2,\ v=x\)，故 \(\mathrm du=2\frac{\ln x}{x}\,\mathrm dx\)。
\[
\begin{aligned}
&\int(\ln x)^2\,\mathrm dx\\
&=x(\ln x)^2-2\int\ln x\,\mathrm dx\\
&=x[(\ln x)^2-2\ln x+2]+C.
\end{aligned}
\]

（6）全轴上取 \(u=\arctan x,\ v=\frac{x^2}{2}\)。于是
\[\begin{aligned}
&\int x\arctan x\,\mathrm dx\\
&=\tfrac{x^2}2\arctan x-\tfrac12\int\tfrac{x^2}{1+x^2}\,\mathrm dx\\
&=\tfrac{1+x^2}{2}\arctan x-\tfrac x2+C.
\end{aligned}\]
其中 \(\frac{x^2}{1+x^2}=1-\frac1{1+x^2}\)。

（7）实定义区间为 \(x>1\)。对 \(\ln(\ln x)\) 取 \(u=\ln(\ln x),\ v=x\)，得到
\[
\begin{aligned}
&\int\ln(\ln x)\,\mathrm dx\\
&=x\ln(\ln x)-\int\tfrac{\mathrm dx}{\ln x}.
\end{aligned}
\]
与题中的第二项相加，所求为 \(x\ln(\ln x)+C\)。

（8）在 \(|x|<1\) 取 \(u=(\arcsin x)^2,\ v=x\)。分部后令 \(t=\arcsin x\)：
\[
\begin{aligned}
&\int(\arcsin x)^2\,\mathrm dx\\
&=xt^2-2\int t\sin t\,\mathrm dt,\\
&\int t\sin t\,\mathrm dt\\
&=-t\cos t+\sin t+C .
\end{aligned}
\]
第二式用 \(u=t,\ v=-\cos t\)。回代得 \(x(\arcsin x)^2+2\arcsin x\sqrt{1-x^2}-2x+C\)。两端可连续延伸，并由内侧导数极限与中值定理核验原函数。

（9）在 \(\cos x\ne0\) 的各区间固定一个原函数代表 \(I\)，取 \(u=\sec x,\ v=\tan x\)。由 \(\tan^2x=\sec^2x-1\)，分部后
\[
\begin{aligned}
&I\\
&=\sec x\tan x-\int\sec x\tan^2x\,\mathrm dx\\
&=\sec x\tan x-I+\int\sec x\,\mathrm dx.
\end{aligned}
\]
移项得 \(\frac12\sec x\tan x+\frac12\ln|\sec x+\tan x|+C\)。

（10）令 \(S=\sqrt{x^2+c}\)，其中 \(c=a^2\) 或 \(-a^2\)。在 \(S>0\) 的每个区间里取 \(u=S,\ v=x\)，由 \(x^2=S^2-c\)，
\[\begin{aligned}
I&=xS-\int\tfrac{x^2}{S}\,\mathrm dx\\
 &=xS-I+c\int\tfrac{\mathrm dx}S .
\end{aligned}\]
因此 \(I=\frac12xS+\frac c2\ln|x+S|+C\)。对数项求导为 \(\frac1S\)，因为 \(x+S\ne0\) 且 \(S'=\frac xS\)。\(c=a^2\) 时适用于全轴。\(c=-a^2\) 时在 \(x<-a\)、\(x>a\) 分别使用，左右常数独立；两支可延到各自的 \(S=0\) 端点，内侧导数为 0。`,
      m`求 \(\int x^2\ln(1+x)\,\mathrm dx\)。`,
      m`在 \(x>-1\) 取 \(u=\ln(1+x),\ v=\frac{x^3}{3}\)。分部后需减去 \(\frac13\int\frac{x^3}{1+x}\,\mathrm dx\)。由 \(\frac{x^3}{1+x}=x^2-x+1-\frac1{1+x}\)，得 \(\frac{x^3+1}{3}\ln(1+x)-\frac{x^3}{9}+\frac{x^2}{6}-\frac x3+C\)。`,source(2)],
    [181,C,'四条复合函数积分公式',
      m`设 \(f\) 可导，求
（1）\(\int(f(x))^\alpha f'(x)\,\mathrm dx\)（\(\alpha\ne-1\)）。
（2）\(\int\frac{f'(x)}{1+(f(x))^2}\,\mathrm dx\)。
（3）\(\int\frac{f'(x)}{f(x)}\,\mathrm dx\)。
（4）\(\int e^{f(x)}f'(x)\,\mathrm dx\)。`,
      '统一令 u=f(x)，每一问分别核对外层原函数的定义区间。',
      m`（1）在 \(u=f(x)\) 落入幂函数实定义区间且适用幂法则的区间上（任意实指数可取 \(f(x)>0\)），\(\mathrm du=f'(x)\,\mathrm dx\)。故
\[\int u^\alpha\,\mathrm du=\tfrac{(f(x))^{\alpha+1}}{\alpha+1}+C.\]

（2）\(1+(f(x))^2>0\)。令 \(u=f(x)\)，则积分为
\[\int\tfrac{\mathrm du}{1+u^2}=\arctan(f(x))+C.\]

（3）在 \(f(x)\ne0\) 的各连通区间，令 \(u=f(x)\ne0\)，得
\[\int\tfrac{\mathrm du}{u}=\ln|f(x)|+C.\]

（4）仍令 \(u=f(x)\)，\(\mathrm du=f'(x)\,\mathrm dx\)，得
\[\int e^u\,\mathrm du=e^{f(x)}+C.\]`,
      m`求 \(\int\frac{\cos x}{4+\sin^2x}\,\mathrm dx\)，说明该式是否要求换元在全实轴一一对应。`,
      m`令 \(u=\sin x\)，积分为 \(\frac12\arctan(\frac{\sin x}{2})+C\)。可直接求导得到原式，这里使用第一换元法，\(\sin x\) 全轴无需单射，所得原函数适用于全轴。`,source(3)],
    [181,P,'正切幂、正余弦幂的递推',
      m`证明（1）当 \(n\ge2\) 时，\(I_n=\int\tan^nx\,\mathrm dx\) 满足 \(I_n=\frac{\tan^{n-1}x}{n-1}-I_{n-2}\)。（2）令 \(I(m,n)=\int\cos^mx\sin^nx\,\mathrm dx\)，分别证明原书降余弦阶与降正弦阶的两式（\(m,n\ge2\) 为整数）。`,
      '正切幂用 sec²−1。正余弦幂可直接求两个乘积的导数，再移项读出两条递推。',
      m`各递推式的常数统一在求出原函数后加。

（1）在 \(\cos x\ne0\) 的各区间，由 \(\tan^2x=\sec^2x-1\)，
\[\begin{aligned}
I_n&=\int\tan^{n-2}x\,\sec^2x\,\mathrm dx-I_{n-2}\\
&=\tfrac{\tan^{n-1}x}{n-1}-I_{n-2}.
\end{aligned}\]
第一项令 \(u=\tan x\)。

（2）令 \(F=\cos^{m-1}x\sin^{n+1}x\)。求导，并把 \(\sin^2x\) 化为 \(1-\cos^2x\)，得
\[
\begin{aligned}
F'&=(m+n)\cos^mx\sin^nx\\
&\quad-(m-1)\cos^{m-2}x\sin^nx.
\end{aligned}
\]
逐项积分并除以 \(m+n\)，得到
\[
I(m,n)=\tfrac{F}{m+n}+\tfrac{m-1}{m+n}I(m-2,n).
\]
再令 \(G=\cos^{m+1}x\sin^{n-1}x\)。对其求导，用 \(\cos^2x=1-\sin^2x\)，得
\[
\begin{aligned}
G'&=(n-1)\cos^mx\sin^{n-2}x\\
&\quad-(m+n)\cos^mx\sin^nx.
\end{aligned}
\]
积分并移项得
\[
\begin{aligned}
I(m,n)&=-\tfrac{G}{m+n}\\
&\quad+\tfrac{n-1}{m+n}I(m,n-2).
\end{aligned}
\]
由于正整数幂定义在全轴，第二问的两式适用于全实轴。`,
      m`推导 \(J_n=\int\cot^n x\,\mathrm dx\)（\(n\ge2\)）的递推。`,
      m`在 \(\sin x\ne0\) 的每区间，用 \(\cot^2x=\csc^2x-1\) 及 \(u=\cot x,\ \mathrm du=-\csc^2x\,\mathrm dx\)，得 \(J_n=-\frac{\cot^{n-1}x}{n-1}-J_{n-2}\)，积分常数归并。`,source(4)],
    [181,C,'应用三角幂的递推',
      m`利用上题递推计算（1）\(\int\tan^3x\,\mathrm dx\)；（2）\(\int\tan^4x\,\mathrm dx\)；（3）\(\int\cos^2x\sin^4x\,\mathrm dx\)。`,
      '前两问分别降至正切一次幂和零次幂。第三问连续降正弦幂次。',
      m`（1）在 \(\cos x\ne0\) 的各区间，令 \(n=3\)：
\[
\begin{aligned}
&I_3=\tfrac12\tan^2x-I_1\\
&=\tfrac12\tan^2x+\ln|\cos x|+C.
\end{aligned}
\]

（2）仍在各区间，先用 \(I_2=\tan x-I_0\)，\(I_0=x\)。再用递推，
\[
\begin{aligned}
&I_4=\tfrac13\tan^3x-I_2\\
&=\tfrac13\tan^3x-\tan x+x+C.
\end{aligned}
\]

（3）在全实轴，按第 4 题的第二条公式，
\[\begin{aligned}
I(2,4)&=-\tfrac{\cos^3x\sin^3x}{6}+\tfrac12 I(2,2),\\
I(2,2)&=-\tfrac{\cos^3x\sin x}{4}+\tfrac14 I(2,0),\\
I(2,0)&=\tfrac x2+\tfrac14\sin2x .
\end{aligned}\]
故
\[\begin{aligned}
I(2,4)
&=-\tfrac{\cos^3x\sin^3x}{6}-\tfrac{\cos^3x\sin x}{8}\\
&\quad+\tfrac x{16}+\tfrac{\sin2x}{32}+C .
\end{aligned}\]`,
      m`用递推求 \(\int\tan^5x\,\mathrm dx\)。`,
      m`在每个 \(\cos x\ne0\) 的区间，\(I_5=\frac14\tan^4x-I_3\)。代入第（1）问所得 \(I_3\)，给出 \(\frac14\tan^4x-\frac12\tan^2x-\ln|\cos x|+C\)。`,source(5)],
    [181,P,'四种不定积分递推',
      m`对于正整数 \(n\)，导出下列各积分的递推公式。
（1）\(\int x^n e^{kx}\,\mathrm dx\)（\(k\ne0\)）。
（2）\(\int(\ln x)^n\,\mathrm dx\)。
（3）\(\int(\arcsin x)^n\,\mathrm dx\)。
（4）\(\int e^{ax}\sin^nx\,\mathrm dx\)。`,
      '多项式和对数幂分部一次降一阶，反正弦幂和指数正弦幂把辅助积分消掉后降两阶。',
      m`各式先固定原函数代表，最终合并积分常数。

（1）全实轴取 \(u=x^n,\ v=\frac1k e^{kx}\)。则
\[
\begin{aligned}
&I_n=\tfrac{x^ne^{kx}}k-\tfrac nk I_{n-1},\\
&I_0=\tfrac{e^{kx}}k .
\end{aligned}
\]

（2）在 \(x>0\) 取 \(u=(\ln x)^n,\ v=x\)，于是 \(\mathrm du=\frac n x(\ln x)^{n-1}\mathrm dx\)，故
\[
\begin{aligned}
&I_n=x(\ln x)^n-n I_{n-1},\\
&I_0=x.
\end{aligned}
\]

（3）在 \(|x|<1\) 令 \(x=\sin t,\ |t|<\frac\pi2\)，则 \(I_n=\int t^n\cos t\,\mathrm dt\)。若 \(n\ge2\)，两次分部得到
\[\begin{aligned}
&I_n=t^n\sin t-nJ,\\
&J=\int t^{n-1}\sin t\,\mathrm dt\\
&\phantom{J}=-t^{n-1}\cos t+(n-1)I_{n-2}.
\end{aligned}\]
因此令 \(S=\sqrt{1-x^2}\)、\(t=\arcsin x\)，有
\[
\begin{aligned}
I_n&=xt^n+nt^{n-1}S\\
&\quad-n(n-1)I_{n-2}.
\end{aligned}
\]
起点 \(I_0=x\)，\(I_1=xt+S\)。各表达式可连续延拓到 \(\pm1\)，并由内侧导数的极限验端点。

（4）令 \(F=e^{ax}\sin^nx\)、\(G=e^{ax}\sin^{n-1}x\cos x\)。当 \(n\ge2\)，记被积函数 \(f_n=e^{ax}\sin^nx\) 及 \(g=e^{ax}\sin^{n-1}x\cos x\)。求导给
\[\begin{aligned}
F'&=a f_n+n g,\\
G'&=a g+(n-1)f_{n-2}-n f_n .
\end{aligned}\]
故 \(aF'-nG'=(a^2+n^2)f_n-n(n-1)f_{n-2}\)。积分并移项得
\[
I_n=\tfrac{aF-nG}{a^2+n^2}
+\tfrac{n(n-1)}{a^2+n^2} I_{n-2}.
\]
\(I_1=\frac{e^{ax}(a\sin x-\cos x)}{a^2+1}\)。\(I_0=\frac{e^{ax}}a\)（\(a\ne0\)）或 \(x\)（\(a=0\)）。以上适用于全轴。`,
      m`设 \(x>0,\ k\ne0\)。导出 \(J_n=\int x^{k-1}(\ln x)^n\,\mathrm dx\) 的递推。`,
      m`令 \(u=(\ln x)^n,\ v=\frac{x^k}{k}\)，得 \(J_n=\frac{x^k(\ln x)^n}{k}-\frac nkJ_{n-1}\)，基底 \(J_0=\frac{x^k}{k}\)，最后加 \(C\)。`,source(6)],
    [181,C,'代入四条递推',
      m`用上题所得递推公式计算（1）\(\int x^3e^{2x}\,\mathrm dx\)；（2）\(\int(\ln x)^3\,\mathrm dx\)；（3）\(\int(\arcsin x)^3\,\mathrm dx\)；（4）\(\int e^x\sin^3x\,\mathrm dx\)。`,
      '写出起点与递推下降的顺序。积分常数最后统一补上。',
      m`（1）全轴上令 \(I_n=\int x^ne^{2x}\,\mathrm dx\)，依次用
\[\begin{aligned}
 I_0&=\tfrac12e^{2x},\\
 I_1&=\tfrac12xe^{2x}-\tfrac12I_0,\\
 I_2&=\tfrac12x^2e^{2x}-I_1,\\
 I_3&=\tfrac12x^3e^{2x}-\tfrac32 I_2 .
\end{aligned}\]
代入得 \(I_3=e^{2x}(\frac{x^3}2-\frac34x^2+\frac34x-\frac38)+C\)。

（2）在 \(x>0\) 令 \(t=\ln x\)。递推给 \(I_0=x,\ I_1=xt-x,\ I_2=xt^2-2I_1\)。所以
\[
\begin{aligned}
&I_3=xt^3-3I_2\\
&=x(t^3-3t^2+6t-6)+C.
\end{aligned}
\]
回代 \(t=\ln x\)。

（3）在 \(|x|<1\) 取 \(t=\arcsin x,\ S=\sqrt{1-x^2}\)。第 6 题（3）给
\[
I_3=xt^3+3t^2S-6I_1 .
\]
将 \(I_1=xt+S\) 代回，得 \(xt^3+3t^2S-6xt-6S+C\)。可连续延至两端，按单侧导数核验。

（4）第 6 题（4）取 \(a=1,n=3\)，得到
\[
\begin{aligned}
&I_3=\tfrac{e^x}{10}(\sin^3x-3\sin^2x\cos x)\\
&\qquad+\tfrac35 I_1 .
\end{aligned}
\]
以 \(I_1=\frac12e^x(\sin x-\cos x)\) 代入，令 \(s=\sin x,c=\cos x\)，得到全轴上的原函数
\[
\tfrac{e^x}{10}(s^3-3s^2c+3s-3c)+C.
\]`,
      m`用递推计算 \(\int(\ln x)^4\,\mathrm dx\)。`,
      m`在 \(x>0\) 写 \(t=\ln x\)。由 \(I_4=xt^4-4I_3\)、\(I_3=x(t^3-3t^2+6t-6)\)，得 \(x(t^4-4t^3+12t^2-24t+24)+C\)，回代 \(t=\ln x\)。`,source(7)],
  ]);
})();
