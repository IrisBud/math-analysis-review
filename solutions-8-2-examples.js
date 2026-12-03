(() => {
  const m=String.raw;
  const C='calculation', P='proof';
  const question = (page, title, statement, guidance, exam, variant, variantSolution, extra) =>
    [page,C,title,statement,guidance,exam,variant,variantSolution,extra];
  window.addTextbookQuestions('8.2','example',[
    question(173,'对数导数的凑微分',
      m`求 \(\int\tan x\,\mathrm dx\)。`,
      '正切写成正弦与余弦的商，分子是分母导数的相反数。',
      m`在 \(\cos x\ne0\) 的任一连通区间内，令 \(u=\cos x\)，则 \(\mathrm du=-\sin x\,\mathrm dx\) 且 \(u\ne0\)。故
\[\begin{aligned}
\int\tan x\,\mathrm dx
&=-\int\tfrac{\mathrm du}{u}\\
&=-\ln|\cos x|+C.
\end{aligned}\]`,
      m`求 \(\int\frac{\sin x}{\,2-\cos x\,}\,\mathrm dx\)。`,
      m`在全轴 \(u=2-\cos x\ge1\)，\(\mathrm du=\sin x\,\mathrm dx\)。积分为 \(\ln(2-\cos x)+C\)，求导即验得。`),
    question(173,'把二次式化成标准反正切',
      m`求 \(\int\frac{\mathrm dx}{a^2+x^2}\)，其中 \(a>0\)。`,
      '分母提出 a 的平方，线性换元的微分补回一个 a。',
      m`对 \(x\in\mathbb R\)，令 \(u=\frac xa\)，\(\mathrm dx=a\,\mathrm du\)。于是
\[\begin{aligned}
\int\tfrac{\mathrm dx}{a^2+x^2}
&=\tfrac1a\int\tfrac{\mathrm du}{1+u^2}\\
&=\tfrac1a\arctan(\tfrac xa)+C.
\end{aligned}\]`,
      m`求 \(\int\frac{\mathrm dx}{x^2+4x+13}\)。`,
      m`分母为 \((x+2)^2+9>0\)。令 \(u=\frac{x+2}{3}\)，则 \(\mathrm dx=3\,\mathrm du\)，积分为 \(\frac13\arctan(\frac{x+2}{3})+C\)，适用于全轴。`),
    question(174,'带参数的反正弦积分',
      m`求 \(\int\frac{\mathrm dx}{\sqrt{a^2-x^2}}\)，其中 \(a>0\)。`,
      '根式在分母，必须令根内严格为正。提出正参数后可用反正弦公式。',
      m`定义区间为 \((-a,a)\)。令 \(u=\frac xa\)，则 \(|u|<1\)，且 \(\mathrm dx=a\,\mathrm du\)。于是
\[\begin{aligned}
\int\tfrac{\mathrm dx}{\sqrt{a^2-x^2}}
&=\int\tfrac{\mathrm du}{\sqrt{1-u^2}}\\
&=\arcsin(\tfrac xa)+C.
\end{aligned}\]`,
      m`求 \(\int\frac{\mathrm dx}{\sqrt{12+4x-x^2}}\)，并给出实定义区间。`,
      m`根内为 \(16-(x-2)^2\)，故 \(-2<x<6\)。令 \(u=\frac{x-2}{4}\)，分母变为 \(4\sqrt{1-u^2}\)，微分为 \(4\,\mathrm du\)，积分为 \(\arcsin(\frac{x-2}{4})+C\)。`),
    question(174,'平方差拆成两个对数',
      m`求 \(\int\frac{\mathrm dx}{x^2-a^2}\)，其中 \(a\ne0\)。`,
      '先拆成两个一次因式的倒数，再在各连通区间分别选常数。',
      m`在 \(x\ne\pm a\) 的每个区间内，
\[
\tfrac1{x^2-a^2}=\tfrac1{2a}
  \left(\tfrac1{x-a}-\tfrac1{x+a}\right).
\]
逐项积分得
\[
\int\tfrac{\mathrm dx}{x^2-a^2}
=\tfrac1{2a}\ln\left|\tfrac{x-a}{x+a}\right|+C .
\]`,
      m`求 \(\int\frac{2x+1}{x(x-3)}\,\mathrm dx\)。`,
      m`令 \(\frac{2x+1}{x(x-3)}=\frac A x+\frac{B}{x-3}\)。通分比较系数得 \(-3A=1,\ A+B=2\)，所以 \(A=-\frac13,\ B=\frac73\)。在 \(x\ne0,3\) 的各连通区间，积分为 \(-\frac13\ln|x|+\frac73\ln|x-3|+C\)。`),
    question(174,'正割的两种凑微分',
      m`求 \(\int\sec x\,\mathrm dx\)，并说明教材所列两种结果等价。`,
      '既可以把余弦平方换成一减正弦平方，也可以构造导数成比例的 sec x + tan x。',
      m`任取 \(\cos x\ne0\) 的一个区间。第一法令 \(u=\sin x\)，有 \(|u|<1\)，则
\[\begin{aligned}
\int\sec x\,\mathrm dx
&=\int\tfrac{\cos x\,\mathrm dx}{1-\sin^2x}\\
&=\int\tfrac{\mathrm du}{1-u^2}\\
&=\tfrac12\ln\tfrac{1+u}{1-u}+C .
\end{aligned}\]
回代 \(u=\sin x\)。

第二法令 \(v=\sec x+\tan x\)。由 \((\sec x+\tan x)(\sec x-\tan x)=1\) 知 \(v\ne0\)，且 \(v'=\sec x\,v\)。故积分为 \(\ln|\sec x+\tan x|+C\)。两式相同，因为
\[
\begin{aligned}
&(\sec x+\tan x)^2
=\tfrac{(1+\sin x)^2}{\cos^2x}\\
&=\tfrac{1+\sin x}{1-\sin x}.
\end{aligned}
\]`,
      m`求 \(\int\frac{\sec x}{\sec x+\tan x}\,\mathrm dx\)，并反求导核对。`,
      m`分母在 \(\cos x\ne0\) 时非零。乘以 \(\sec x-\tan x\)，得到 \(\sec^2x-\sec x\tan x=(\tan x-\sec x)'\)。故各区间积分为 \(\tan x-\sec x+C\)。`),
    question(175,'不同根次用公倍数换元',
      m`求 \(\int\frac{\mathrm du}{\sqrt u+\sqrt[3]u}\)。`,
      '平方根与立方根同时出现，令 u 为六次幂。正的换元变量保持一一对应。',
      m`定义区间为 \(u>0\)。令 \(u=t^6,\ t>0\)，则 \(\mathrm du=6t^5\,\mathrm dt\)，且
\[
\begin{aligned}
&\int\tfrac{\mathrm du}{\sqrt u+\sqrt[3]u}\\
&=6\int\tfrac{t^3}{t+1}\,\mathrm dt\\
&=6\int(t^2-t+1-\tfrac1{t+1})\,\mathrm dt .
\end{aligned}
\]
积分后令 \(t=u^{\frac16}\)，得到
\[\begin{aligned}
&2\sqrt u-3\sqrt[3]u+6\sqrt[6]u\\
&\qquad -6\ln(1+\sqrt[6]u)+C .
\end{aligned}\]`,
      m`求 \(\int\frac{\mathrm dx}{\sqrt x+\sqrt[4]x}\)。`,
      m`在 \(x>0\) 取 \(t=x^{\frac14}>0\)，得 \(4\int\frac{t^2}{t+1}\,\mathrm dt=4\int(t-1+\frac1{t+1})\,\mathrm dt\)。回代得 \(2\sqrt x-4\sqrt[4]x+4\ln(1+\sqrt[4]x)+C\)。`),
    question(176,'平方根为半圆型时的换元',
      m`求 \(\int\sqrt{a^2-x^2}\,\mathrm dx\)，其中 \(a>0\)。`,
      '把 x 写成 a 乘正弦，选余弦为非负的分支，根式即可化成余弦。',
      m`在 \(-a<x<a\) 令 \(x=a\sin t\)，取 \(|t|<\frac\pi2\)。则 \(t=\arcsin(\frac xa)\)，\(\sqrt{a^2-x^2}=a\cos t\)，\(\mathrm dx=a\cos t\,\mathrm dt\)。于是
\[
\begin{aligned}
&\int\sqrt{a^2-x^2}\,\mathrm dx\\
&=a^2\int\cos^2t\,\mathrm dt\\
&=\tfrac{a^2}{2}(t+\sin t\cos t)+C .
\end{aligned}
\]
代回 \(t\) 得
\[
\begin{aligned}
F(x)&=\tfrac{a^2}{2}\arcsin(\tfrac xa)\\
&\quad+\tfrac x2\sqrt{a^2-x^2}+C .
\end{aligned}
\]
原式在 \(x=\pm a\) 亦定义。上式连续延伸到两端，内侧导数趋于 0，由拉格朗日中值定理，端点的内侧导数也为 0。`,
      m`求 \(\int\sqrt{4-(x-1)^2}\,\mathrm dx\)。`,
      m`先令 \(u=x-1\)，在 \(-2<u<2\) 取 \(u=2\sin t,\ |t|<\frac\pi2\)。积分化为 \(4\int\cos^2t\,\mathrm dt=2(t+\sin t\cos t)+C\)，反代得 \(2\arcsin(\frac{x-1}{2})+\frac12(x-1)\sqrt{4-(x-1)^2}+C\)。可连续延至 \(-1,3\) 并按单侧导数验证。`),
    question(176,'平方差根式的正、负两支',
      m`求 \(\int\frac{\mathrm dx}{\sqrt{x^2-a^2}}\)，其中 \(a>0\)。`,
      '先在正支做正割换元。负支可令 y = −x，避免直接给根式选错符号。',
      m`当 \(x>a\) 时令 \(x=a\sec t\)，其中 \(0<t<\frac\pi2\)。此时
\[
\begin{aligned}
&\sqrt{x^2-a^2}=a\tan t,
\quad\mathrm dx\\
&=a\sec t\tan t\,\mathrm dt .
\end{aligned}
\]
积分变成 \(\int\sec t\,\mathrm dt=\ln(\sec t+\tan t)+C\)。回代后为 \(\ln(x+\sqrt{x^2-a^2})+C\)，吸收了常数 \(-\ln a\)。

当 \(x<-a\) 时，令 \(y=-x>a\)，积分变成 \(-\int\frac{\mathrm dy}{\sqrt{y^2-a^2}}\)，于是为 \(-\ln(-x+\sqrt{x^2-a^2})+C\)。记 \(S=\sqrt{x^2-a^2}\)，有 \((-x+S)(-x-S)=a^2\)，且二因子均正。因此负支也可写为 \(\ln|x+S|+C\)。两支上的常数独立。`,
      m`求 \(\int\frac{x}{\sqrt{(x-1)^2-4}}\,\mathrm dx\)，并给出实定义区间。`,
      m`令 \(u=x-1,\ S=\sqrt{u^2-4}>0\)。因此 \(x<-1\) 或 \(x>3\)。因为 \(x=u+1\)，所求分成
\[
I=\int\tfrac{u}{S}\,\mathrm du+\int\tfrac{\mathrm du}{S}.
\]
第一项为 \(S\)。第二项为 \(\ln|u+S|\)，因 \((u+S)'=\tfrac{u+S}S\) 且 \(u+S\ne0\)。所以 \(I=S+\ln|u+S|+C\)，回代 \(u=x-1\)，两支取各自的常数。`),
    question(177,'正切换元降低平方分母',
      m`求 \(\int\frac{\mathrm dx}{(x^2+a^2)^2}\)，其中 \(a>0\)。`,
      '令 x 为 a 倍正切，微分可约掉分母中的一组正割平方。',
      m`令 \(x=a\tan t\)，\(|t|<\frac\pi2\)，这一分支覆盖所有实数 \(x\)。于是
\[\begin{aligned}
\int\tfrac{\mathrm dx}{(x^2+a^2)^2}
&=\tfrac1{a^3}\int\cos^2t\,\mathrm dt\\
&=\tfrac{t+\sin t\cos t}{2a^3}+C .
\end{aligned}\]
由 \(t=\arctan(\frac xa)\)、\(\sin t\cos t=\frac{ax}{x^2+a^2}\)，故
\[
\frac{1}{2a^3}\left(\arctan(\tfrac xa)
+\frac{ax}{x^2+a^2}\right)+C.
\]`,
      m`求 \(\int\frac{x^2}{(x^2+4)^2}\,\mathrm dx\)。`,
      m`令 \(x=2\tan t,\ |t|<\frac\pi2\)，得 \(\frac12\int\sin^2t\,\mathrm dt=\frac14(t-\sin t\cos t)+C\)。回代 \(t=\arctan(\frac x2)\)、\(\sin t\cos t=\frac{2x}{x^2+4}\)，适用于 \(\mathbb R\)。`),
    question(177,'双支上的两种换元',
      m`求 \(\int\frac{\mathrm dx}{x^2\sqrt{x^2-1}}\)，分别用两种换元法。`,
      '先在每一支固定符号。开平方后出现的是绝对值，回代的符号不能丢。',
      m`定义域为 \(|x|>1\)。在每个连通区间记 \(\sigma=\operatorname{sgn}x\)。

第一法取 \(u=\frac1x\)，则 \(\mathrm du=-x^{-2}\,\mathrm dx\)，有 \(\sqrt{x^2-1}=|x|\sqrt{1-u^2}\)、\(|u|=\sigma u\)。因此
\[\begin{aligned}
\int\tfrac{\mathrm dx}{x^2\sqrt{x^2-1}}
&=-\sigma\int\tfrac{u\,\mathrm du}{\sqrt{1-u^2}}\\
&=\sigma\sqrt{1-u^2}+C\\
&=\tfrac{\sqrt{x^2-1}}{x}+C .
\end{aligned}\]

第二法取 \(x=\sigma\sec t,\ 0<t<\frac\pi2\)。则 \(\sqrt{x^2-1}=\tan t>0\)，\(\mathrm dx=\sigma\sec t\tan t\,\mathrm dt\)。积分为 \(\sigma\int\cos t\,\mathrm dt=\sigma\sin t+C\)。回代时 \(\sin t=\frac{\sqrt{x^2-1}}{|x|}\)，也得前式。`,
      m`求 \(\int\frac{\sqrt{x^2-4}}{x^3}\,\mathrm dx\)，处理正、负两支。`,
      m`对 \(|x|>2\)，令 \(\sigma=\operatorname{sgn}x\)，取 \(x=2\sigma\sec t\)，\(0<t<\tfrac\pi2\)。于是 \(\sqrt{x^2-4}=2\tan t\)，而 \(\mathrm dx=2\sigma\sec t\tan t\,\mathrm dt\)。代入后两个 \(\sigma\) 抵消，得到
\[
\begin{aligned}
I&=\tfrac12\int\sin^2t\,\mathrm dt\\
&=\tfrac t4-\tfrac{\sin2t}8+C.
\end{aligned}
\]
回代 \(t=\arccos(\tfrac2{|x|})\)。结果在两支都可求导核验，各支常数独立。\(x=\pm2\) 属于原定义域，可连续延拓到相应端点。因内点导数趋于 0，在端点至邻点的区间用中值定理可知内侧导数为 0。`,
      {description:'按第六版两种换元法推导。根式提出 |x| 后，补齐书上未展开的负半支。'}),
    question(178,'分部积分消掉一次因子',
      m`求 \(\int x\cos x\,\mathrm dx\)。`,
      '把一次因子作为 u，三角项先积出 v。',
      m`在全实轴取 \(u=x,\ \mathrm dv=\cos x\,\mathrm dx\)，则 \(\mathrm du=\mathrm dx,\ v=\sin x\)。所以
\[
\begin{aligned}
&\int x\cos x\,\mathrm dx\\
&=x\sin x-\int\sin x\,\mathrm dx\\
&=x\sin x+\cos x+C .
\end{aligned}
\]`,
      m`求 \(\int x\sin(2x)\,\mathrm dx\)。`,
      m`在全轴取 \(u=x,\ v=-\frac12\cos2x\)，则分部积分得 \(-\frac x2\cos2x+\frac12\int\cos2x\,\mathrm dx=-\frac x2\cos2x+\frac14\sin2x+C\)。`),
    question(178,'反正切的分部积分',
      m`求 \(\int\arctan x\,\mathrm dx\)。`,
      '反正切求导后是有理式，令它做 u，令 dx 做 dv。',
      m`在 \(\mathbb R\) 上，取 \(u=\arctan x,\ \mathrm dv=\mathrm dx\)。则 \(v=x,\ \mathrm du=\frac{\mathrm dx}{1+x^2}\)，从而
\[\begin{aligned}
&\int\arctan x\,\mathrm dx\\
&=x\arctan x-\int\tfrac{x\,\mathrm dx}{1+x^2}\\
&=x\arctan x-\tfrac12\ln(1+x^2)+C .
\end{aligned}\]
最后一个积分取 \(w=1+x^2>0\)，\(\mathrm dw=2x\,\mathrm dx\)。`,
      m`求 \(\int\arctan(3x)\,\mathrm dx\)。`,
      m`对全轴令 \(u=\arctan(3x),\ v=x\)。分部后减去 \(\int\frac{3x}{1+9x^2}\,\mathrm dx=\frac16\ln(1+9x^2)\)，故原函数为 \(x\arctan(3x)-\frac16\ln(1+9x^2)+C\)。`),
    question(178,'对数因子求导后消去分母',
      m`求 \(\int x^3\ln x\,\mathrm dx\)。`,
      '以对数为 u，以三次幂为 dv，分部后剩下多项式积分。',
      m`在 \(x>0\) 取 \(u=\ln x,\ \mathrm dv=x^3\,\mathrm dx\)，得 \(v=\frac{x^4}4,\ \mathrm du=\frac{\mathrm dx}x\)。于是
\[
\begin{aligned}
&\int x^3\ln x\,\mathrm dx\\
&=\tfrac{x^4}{4}\ln x-\tfrac14\int x^3\,\mathrm dx\\
&=\tfrac{x^4}{4}\ln x-\tfrac{x^4}{16}+C .
\end{aligned}
\]`,
      m`求 \(\int\frac{\ln x}{x^2}\,\mathrm dx\)。`,
      m`在 \(x>0\) 选 \(u=\ln x,\ v=-\frac1x\)。得 \(-\frac{\ln x}{x}+\int x^{-2}\,\mathrm dx=-\frac{\ln x+1}{x}+C\)。`),
    question(178,'连续分部使多项式降阶',
      m`求 \(\int x^2e^{-x}\,\mathrm dx\)。`,
      '每次把多项式放到 u 上，连续两次就只剩指数积分。',
      m`全轴上反复用 \(\int e^{-x}\,\mathrm dx=-e^{-x}+C\)。第一次取 \(u=x^2,\ v=-e^{-x}\)，第二次取 \(u=x,\ v=-e^{-x}\)，得到
\[
\begin{aligned}
&\int x^2 e^{-x}\,\mathrm dx\\
&=-x^2 e^{-x}+2\int xe^{-x}\,\mathrm dx,\\
&\int xe^{-x}\,\mathrm dx\\
&=-xe^{-x}+\int e^{-x}\,\mathrm dx\\
&=-xe^{-x}-e^{-x}+C .
\end{aligned}
\]
故所求为 \(-e^{-x}(x^2+2x+2)+C\)。`,
      m`求 \(\int x^2e^{2x}\,\mathrm dx\)。`,
      m`在全轴先取 \(u=x^2,\ v=\frac12e^{2x}\)，结果为 \(\frac{x^2}{2}e^{2x}-\int xe^{2x}\,\mathrm dx\)。再取 \(u=x\) 得后者为 \(\frac x2e^{2x}-\frac14e^{2x}\)（常数归并）。代回得 \(e^{2x}(\frac{x^2}{2}-\frac x2+\frac14)+C\)。`),
    question(178,'指数乘三角函数的联立分部',
      m`分别求 \(I_1=\int e^{ax}\cos bx\,\mathrm dx\) 和 \(I_2=\int e^{ax}\sin bx\,\mathrm dx\)（\(a,b\) 为实数）。`,
      '两个分部积分互相调用，联立消元。先确认是否能除以 a，最后检查两个参数同为零的情形。',
      m`定义区间为 \(\mathbb R\)。先设 \(a\ne0\)，两式都取 \(\mathrm dv=e^{ax}\mathrm dx\)，故 \(v=\frac1a e^{ax}\)。对第一式取 \(u=\cos bx\)，对第二式取 \(u=\sin bx\)，忽略过程中可归并的常数，有
\[\begin{aligned}
aI_1-bI_2&=e^{ax}\cos bx,\\
bI_1+aI_2&=e^{ax}\sin bx.
\end{aligned}\]
行列式 \(D=a^2+b^2>0\)。用第一式乘 \(a\) 加第二式乘 \(b\) 求 \(I_1\)，用第二式乘 \(a\) 减第一式乘 \(b\) 求 \(I_2\)，得
\[\begin{aligned}
 I_1&=\tfrac{e^{ax}(a\cos bx+b\sin bx)}{D}+C_1,\\
 I_2&=\tfrac{e^{ax}(a\sin bx-b\cos bx)}{D}+C_2.
\end{aligned}\]
若 \(a=0,\ b\ne0\)，由基本积分直接得 \(I_1=\frac{\sin bx}{b}+C_1,\ I_2=-\frac{\cos bx}{b}+C_2\)，与上述式相容。若 \(a=b=0\)，被积函数分别为 1 和 0，所以 \(I_1=x+C_1,\ I_2=C_2\)。`,
      m`通过待定系数求 \(\int e^{3x}\sin2x\,\mathrm dx\)，验算后给答案。`,
      m`在全轴设 \(F=e^{3x}(A\sin2x+B\cos2x)\)。求导后正弦系数为 \(3A-2B\)，余弦系数为 \(2A+3B\)。令它们分别为 1、0，得 \(A=\frac3{13},B=-\frac2{13}\)，代回求导即为原被积函数。所求为 \(F+C\)。`),
    [179,P,'根式分母的递推',
      m`设 \(n\) 是正整数，导出 \(I_n=\int\frac{x^n}{\sqrt{1-x^2}}\,\mathrm dx\) 的递推公式。`,
      '留一个 x 给根式微分，其余幂做分部积分中的 u，再把根号乘回分母。',
      m`在 \((-1,1)\) 记 \(S=\sqrt{1-x^2}\)，有 \(\mathrm d(-S)=\frac{x}{S}\,\mathrm dx\)。当 \(n\ge2\)，先设 \(u=x^{n-1},\ v=-S\)。分部后
\[\begin{aligned}
&I_n=-x^{n-1}S+(n-1)J,\\
&J=\int x^{n-2}S\,\mathrm dx=I_{n-2}-I_n .

\end{aligned}\]
第二式来自 \(S^2=1-x^2\)。移项得
\[
I_n=-\tfrac{x^{n-1}S}{n}+\tfrac{n-1}{n}I_{n-2}
\]
（积分常数统一在最后加）。起点为 \(I_0=\arcsin x+C\) 与 \(I_1=-S+C\)。所以 \(I_2=\frac12(\arcsin x-xS)+C\)。`,
      m`在 \((-1,1)\) 上计算 \(\int\frac{x^3}{\sqrt{1-x^2}}\,\mathrm dx\)，并用递推结果复核。`,
      m`令 \(u=1-x^2>0\)，则 \(x\,\mathrm dx=-\frac12\,\mathrm du\)，积分为 \(-\frac12\int(1-u)u^{-\frac12}\,\mathrm du=-\sqrt u+\frac13u^{\frac32}+C\)。从递推也得 \(-\frac{x^2S}{3}-\frac{2S}{3}+C=-S+\frac{S^3}{3}+C\)。`],
  ]);
})();
