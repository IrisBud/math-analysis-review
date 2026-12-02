(() => {
  const m=String.raw;
  const C='calculation', P='proof', J='judgement';
  const references=['252–255','255–256','257–258','258','258'];
  const source = (n,note='') => ({
    description:'与文件名标注第五版的《教材习题详解》第八章总练习第 '+n+' 题对照（资料印刷 '+references[n-1]+' 页）。'+note,
  });
  window.addTextbookQuestions('8.total','exercise',[
    [190,C,'二十个综合积分与一次式递推',
      m`求下列不定积分。
（1）\(\int\frac{\sqrt x-2\sqrt[3]x-1}{\sqrt[4]x}\,\mathrm dx\)。
（2）\(\int x\arcsin x\,\mathrm dx\)。
（3）\(\int\frac{\mathrm dx}{1+\sqrt x}\)。
（4）\(\int e^{\sin x}\sin2x\,\mathrm dx\)。
（5）\(\int e^{\sqrt x}\,\mathrm dx\)。
（6）\(\int\frac{\mathrm dx}{x\sqrt{x^2-1}}\)。
（7）\(\int\frac{1-\tan x}{1+\tan x}\,\mathrm dx\)。
（8）\(\int\frac{x^2-x}{(x-2)^3}\,\mathrm dx\)。
（9）\(\int\frac{\mathrm dx}{\cos^4x}\)。
（10）\(\int\sin^4x\,\mathrm dx\)。
（11）\(\int\frac{x-5}{x^3-3x^2+4}\,\mathrm dx\)。
（12）\(\int\arctan(1+\sqrt x)\,\mathrm dx\)。
（13）\(\int\frac{x^7}{x^4+2}\,\mathrm dx\)。
（14）\(\int\frac{\tan x}{1+\tan x+\tan^2x}\,\mathrm dx\)。
（15）\(\int\frac{x^2}{(1-x)^{100}}\,\mathrm dx\)。
（16）\(\int\frac{\arcsin x}{x^2}\,\mathrm dx\)。
（17）\(\int x\ln\frac{1+x}{1-x}\,\mathrm dx\)。
（18）\(\int\frac{\mathrm dx}{\sqrt{\sin x\cos^7x}}\)。
（19）\(\int e^x\big(\frac{1-x}{1+x^2}\big)^2\,\mathrm dx\)。
（20）设 \(u=a_1+b_1x,\ v=a_2+b_2x\)，求 \(I_n=\int\frac{v^n}{\sqrt u}\,\mathrm dx\) 的递推形式。`,
      '先认清实定义区间。根式可换元，有理式先因式分解，反函数、对数及指数乘多项式常用分部。遇到可辨认的乘积导数，直接验算。',
      m`（1）由于四次根在分母，须 \(x>0\)。被积函数等于
\[
x^{\frac14}-2x^{\frac1{12}}-x^{-\frac14}.
\]
逐项积分得 \(\frac45x^{\frac54}-\frac{24}{13}x^{\frac{13}{12}}-\frac43x^{\frac34}+C\)。

（2）在 \(-1<x<1\) 取 \(u=\arcsin x\)，\(v=\frac{x^2}{2}\)，记 \(S=\sqrt{1-x^2}\)。分部后
\[
\begin{aligned}
&I\\
&=\tfrac{x^2}2\arcsin x-\tfrac12\int\tfrac{x^2}{S}\,\mathrm dx,\\
&\int\tfrac{x^2}{S}\,\mathrm dx\\
&=\tfrac12(\arcsin x-xS).
\end{aligned}
\]
第二式由 §8.2 例 16 取 \(n=2\) 得到。代回为 \(\frac{2x^2-1}{4}\arcsin x+\frac{xS}{4}+C\)。两端可连续延拓，按内侧导数核验。

（3）当 \(x>0\) 时取 \(t=\sqrt x\)，\(\mathrm dx=2t\,\mathrm dt\)。化为
\[
\begin{aligned}
&2\int(1-\tfrac1{1+t})\,\mathrm dt\\
&=2\sqrt x-2\ln(1+\sqrt x)+C .
\end{aligned}
\]
可取右导数延至 \(x=0\)，右导数值等于原被积函数在零点的值 1。

（4）全轴上有 \(\sin2x=2\sin x\cos x\)。令 \(t=\sin x\)，原积分为 \(2\int te^t\,\mathrm dt\)。分部积分得 \(2(t-1)e^t+C\)，回代为 \(2(\sin x-1)e^{\sin x}+C\)。

（5）在 \(x>0\) 取 \(t=\sqrt x\)，\(\mathrm dx=2t\,\mathrm dt\)。分部积分给
\[
2\int te^t\,\mathrm dt=2(\sqrt x-1)e^{\sqrt x}+C .
\]
该原函数延至 \(x=0\)，由右侧导数极限和中值定理验证右导数为 1。

（6）定义域 \(|x|>1\)。在每支令 \(\sigma=\operatorname{sgn}x\)，\(u=\frac1{|x|}=\frac{\sigma}{x}\)。此时 \(0<u<1\)，且
\[
\begin{aligned}
&\mathrm du=-\tfrac{\sigma}{x^2}\,\mathrm dx,\\
&\sqrt{x^2-1}=|x|\sqrt{1-u^2}.
\end{aligned}
\]
因此所求为 \(-\int\frac{\mathrm du}{\sqrt{1-u^2}}=\arccos(\frac1{|x|})+C\)。两支积分常数分别取。

（7）原式要求 \(\cos x\ne0,\ \cos x+\sin x\ne0\)。在各连通区间，令 \(u=\sin x+\cos x\)，则
\[
\tfrac{1-\tan x}{1+\tan x}\,\mathrm dx
=\tfrac{\cos x-\sin x}{\cos x+\sin x}\,\mathrm dx
=\tfrac{\mathrm du}{u}.
\]
故为 \(\ln|\sin x+\cos x|+C\)。

（8）在 \(x\ne2\) 的各支，令 \(t=x-2\)。分子变为 \(t^2+3t+2\)，所以原积分为
\[
\begin{aligned}
&\int(t^{-1}+3t^{-2}+2t^{-3})\,\mathrm dt\\
&=\ln|t|-\tfrac3t-\tfrac1{t^2}+C .
\end{aligned}
\]
回代 \(t=x-2\)。

（9）在 \(\cos x\ne0\) 的各支，令 \(t=\tan x\)，\(\mathrm dt=\sec^2x\,\mathrm dx\)。故
\[
\begin{aligned}
&\int\sec^4x\,\mathrm dx=\int(1+t^2)\,\mathrm dt\\
&=\tan x+\tfrac13\tan^3x+C .
\end{aligned}
\]

（10）在全轴上，由 \(\sin^2x=\frac{1-\cos2x}{2}\) 及 \(\cos^2 2x=\frac{1+\cos4x}{2}\)，
\[
\sin^4x=\tfrac38-\tfrac12\cos2x+\tfrac18\cos4x .
\]
逐项积分为 \(\frac38x-\frac14\sin2x+\frac1{32}\sin4x+C\)。

（11）分母为 \((x-2)^2(x+1)\)，故 \(x\ne-1,2\)。取 \(t=x-2\)，在各区间分解
\[
\tfrac{t-3}{t^2(t+3)}
=-\tfrac1{t^2}+\tfrac23\left(\tfrac1t-\tfrac1{t+3}\right).
\]
积分并回代为 \(\frac1{x-2}+\frac23\ln|\frac{x-2}{x+1}|+C\)。

（12）在 \(x>0\) 取 \(t=1+\sqrt x\)，则 \(x=(t-1)^2\)。分部，以 \(u=\arctan t,\ v=(t-1)^2\)，得
\[
I=(t-1)^2\arctan t-\int\tfrac{(t-1)^2}{1+t^2}\,\mathrm dt .
\]
分式等于 \(1-\frac{2t}{1+t^2}\)，所以
\[
\begin{aligned}
I&=(t-1)^2\arctan t-t\\
&\quad+\ln(1+t^2)+C .
\end{aligned}
\]
回代 \(t=1+\sqrt x\)。可连续延至 \(0\)，内侧导数极限为 \(\frac\pi4\)，即端点的右导数。

（13）分母始终为正。令 \(t=x^4,\ \mathrm dt=4x^3\,\mathrm dx\)，则
\[
\begin{aligned}
&I=\tfrac14\int\tfrac{t}{t+2}\,\mathrm dt\\
&=\tfrac14x^4-\tfrac12\ln(x^4+2)+C .
\end{aligned}
\]

（14）原式在 \(\cos x\ne0\) 有定义，因为 \(t^2+t+1>0\)。每支令 \(t=\tan x\)，用
\[
\tfrac{t}{(1+t^2)(1+t+t^2)}
=\tfrac1{1+t^2}-\tfrac1{1+t+t^2}.
\]
逐项积分并给第二个二次式配方，得 \(\arctan t-\frac2{\sqrt3}\arctan(\frac{2t+1}{\sqrt3})+C\)。每支上 \(\arctan(\tan x)=x-k\pi\)，所以可写成
\[
x-\tfrac2{\sqrt3}\arctan(\tfrac{2\tan x+1}{\sqrt3})+C .
\]

（15）在 \(x\ne1\) 的各支令 \(t=1-x\)。因 \(x^2=(1-t)^2\)、\(\mathrm dx=-\mathrm dt\)，有
\[
\begin{aligned}
&I=\int(-t^{-100}+2t^{-99}-t^{-98})\,\mathrm dt\\
&=\tfrac{t^{-99}}{99}-\tfrac{t^{-98}}{49}+\tfrac{t^{-97}}{97}+C .
\end{aligned}
\]
回代 \(t=1-x\)。

（16）在 \(0<|x|<1\)，取 \(u=\arcsin x,\ v=-\frac1x\)。分部得
\[
I=-\tfrac{\arcsin x}x+\int\tfrac{\mathrm dx}{x\sqrt{1-x^2}} .
\]
后一个积分令 \(t=\arcsin x\)，化为 \(\int\csc t\,\mathrm dt\)。其原函数为 \(\ln|\tan\frac t2|\)，而 \(\tan\frac t2=\frac{x}{1+\sqrt{1-x^2}}\)。回代得
\[
-\tfrac{\arcsin x}x+\ln\left|\tfrac{x}{1+\sqrt{1-x^2}}\right|+C .
\]
两支的常数独立，可延到对应的 \(x=\pm1\)，按内侧导数验证。

（17）对数真数为正要求 \(-1<x<1\)。令 \(L=\ln\frac{1+x}{1-x}\)，则 \(L'=\frac2{1-x^2}\)。取 \(u=L,\ v=\frac{x^2}{2}\)，分部后
\[
I=\tfrac{x^2}2L-\int\tfrac{x^2}{1-x^2}\,\mathrm dx .
\]
又 \(\frac{x^2}{1-x^2}=\frac1{1-x^2}-1\)，而 \(\int\frac{\mathrm dx}{1-x^2}=\frac12 L+C\)。故 \(I=x+\frac{x^2-1}{2}L+C\)。

（18）根号位于分母，要求 \(\cos x\ne0\) 且 \(\tan x>0\)。此时 \(\sqrt{\sin x\cos^7x}=\cos^4x\sqrt{\tan x}\)。每支令 \(t=\tan x>0\)，得到
\[
\begin{aligned}
&I=\int (1+t^2)t^{-\frac12}\,\mathrm dt\\
&=2\sqrt t+\tfrac25 t^{\frac52}+C .
\end{aligned}
\]
回代 \(t=\tan x\)，常数逐区间取。

（19）分母恒正，直接验算
\[\begin{aligned}
\left(\tfrac{e^x}{1+x^2}\right)'
 &=\tfrac{e^x[(1+x^2)-2x]}{(1+x^2)^2}\\
 &=e^x\left(\tfrac{1-x}{1+x^2}\right)^2.
\end{aligned}\]
所以积分为 \(\frac{e^x}{1+x^2}+C\)，适用于全轴。

（20）在 \(u>0\) 的区间，先取 \(n=0,1,2,\dots\)，递推中的常数最后归并。若 \(b_1\ne0\)，则 \(I_0=\frac2{b_1}\sqrt u\)。当 \(n\ge1\)，记 \(f_n=\frac{v^n}{\sqrt u}\)。由
\(b_2u=b_1v+b_2a_1-b_1a_2\)，求导得
\[\begin{aligned}
(v^n\sqrt u)'
&=nb_2 v^{n-1}\sqrt u+\tfrac{b_1}2 f_n\\
&=b_1(n+\tfrac12)f_n\\
&\quad+n(b_2a_1-b_1a_2)f_{n-1}.
\end{aligned}\]
积分并移项即得
\[
I_n=\frac{v^n\sqrt u+n(b_1a_2-b_2a_1)I_{n-1}}
              {b_1(n+\tfrac12)} .
\]
若 \(b_1=0\)，需 \(a_1>0\)。此时若 \(b_2\ne0\)，直接积分得 \(\frac{v^{n+1}}{b_2(n+1)\sqrt{a_1}}+C\)；若 \(b_2=0\)，得 \(\frac{a_2^n}{\sqrt{a_1}}x+C\)。\(a_1\le0\) 时，题式在实数范围无定义。`,
      m`找出实数 \(b\)，使 \(e^x\frac{x^2+bx+1}{(1+x^2)^2}\) 恰为 \(\frac{e^x}{1+x^2}\) 的导数。`,
      m`直接求导得到分子 \(e^x(x^2-2x+1)\)。对任意 \(x\) 比较系数，得 \(b=-2\)。分母恒正，因此恒等式在全轴成立。`,
      source(1,'第（6）问按原题分别检查正负支；旧资料在负支的最后一步漏改反余弦的真数符号。第（20）问另查 b₁=0。')],
    [190,C,'四个可望简化的有理积分',
      m`求（1）\(\int\frac{\mathrm dx}{x^4+x^2+1}\)；
（2）\(\int\frac{x^9}{(x^{10}+2x^5+2)^2}\,\mathrm dx\)；
（3）\(\int\frac{x^{3n-1}}{(x^{2n}+1)^2}\,\mathrm dx\)；
（4）\(\int\frac{\cos^3x}{\cos x+\sin x}\,\mathrm dx\)。`,
      '四次式可拆成两个二次式。高次幂有成对的微分，先降变量。三角分式可避开正切，减少人为断点。',
      m`（1）令 \(Q_\pm=x^2\pm x+1>0\)，于是
\[
\tfrac1{x^4+x^2+1}
=\tfrac{x+1}{2Q_+}+\tfrac{1-x}{2Q_-}.
\]
把两分子分别拆为 \(\frac14Q_+'+\frac14\) 与 \(-\frac14Q_-'+\frac14\)，再用 \(Q_\pm=(x\pm\frac12)^2+\frac34\)，得到全轴原函数
\[\begin{aligned}
&\tfrac14\ln\tfrac{Q_+}{Q_-}\\
&+\tfrac1{2\sqrt3}\arctan(\tfrac{2x+1}{\sqrt3})\\
&+\tfrac1{2\sqrt3}\arctan(\tfrac{2x-1}{\sqrt3})+C .
\end{aligned}\]

（2）分母恒正，取 \(t=x^5+1\)，则 \(x^9\mathrm dx=\frac15(t-1)\,\mathrm dt\)。所求化为 \(\frac15\int\frac{t-1}{(t^2+1)^2}\,\mathrm dt\)。第一项令 \(w=1+t^2\)，第二项用平方分母公式，得
\[
I=-\tfrac{1+t}{10(1+t^2)}-\tfrac1{10}\arctan t+C .
\]
将 \(t=x^5+1\) 代回。

（3）若 \(n\ne0\)，在实幂可导且原式有定义的每个区间，取 \(t=x^n,\ \mathrm dt=nx^{n-1}\,\mathrm dx\)。于是
\[
\begin{aligned}
&I=\tfrac1n\int\left(\tfrac1{1+t^2}-\tfrac1{(1+t^2)^2}\right)\,\mathrm dt\\
&=\tfrac1{2n}\left(\arctan t-\tfrac{t}{1+t^2}\right)+C .
\end{aligned}
\]
回代。正整数 \(n\) 可用在全轴，负整数 \(n\) 时排除 0。若 \(n=0\)，在 \(x\ne0\) 的各支，原式为 \(\frac1{4x}\)，结果为 \(\frac14\ln|x|+C\)。

（4）设 \(c=\cos x,\ s=\sin x\)，定义区间排除 \(c+s=0\)。由 \(2c^2=(c-s)(c+s)+1\)，
\[
\tfrac{c^3}{c+s}
=\tfrac12 c(c-s)+\tfrac12\tfrac{c}{c+s}.
\]
后一项再用 \(\frac{c}{c+s}=\frac12+\frac{c-s}{2(c+s)}\)。逐项积分得
\[
\begin{aligned}
&\tfrac x2+\tfrac18\sin2x-\tfrac14\sin^2x\\
&\quad+\tfrac14\ln|\cos x+\sin x|+C .
\end{aligned}
\]
原式在 \(\cos x=0\) 仍有定义，结果也在这些点可导。`,
      m`求 \(\int\frac{x^3}{(x^4+1)^2}\,\mathrm dx\)，用反求导核对。`,
      m`分母恒正，令 \(t=1+x^4\)，\(\mathrm dt=4x^3\,\mathrm dx\)。得到 \(-\frac1{4(1+x^4)}+C\)，在全轴求导正是原式。`,source(2)],
    [191,C,'四个根式积分与消根换元',
      m`求（1）\(\int\frac{\sqrt[3]{1+\sqrt[4]x}}{\sqrt x}\,\mathrm dx\)；
（2）\(\int\frac{\mathrm dx}{\sqrt[4]{1+x^4}}\)；
（3）\(\int\frac{\mathrm dx}{x+\sqrt{x^2-x+1}}\)；
（4）\(\int\frac{1+x^4}{(1-x^4)^{\frac32}}\,\mathrm dx\)。`,
      '第（2）问可选在零点也有效的换元。第（3）问配方后利用平方差把根式消掉。第（4）问先反求导。',
      m`（1）实定义域为 \(x>0\)。取 \(t=\sqrt[3]{1+\sqrt[4]x}>1\)，则 \(x=(t^3-1)^4\)，\(\mathrm dx=12t^2(t^3-1)^3\,\mathrm dt\)，且 \(\sqrt x=(t^3-1)^2\)。所以
\[
\begin{aligned}
&I=12\int t^3(t^3-1)\,\mathrm dt\\
&=\tfrac{12}{7}t^7-3t^4+C.
\end{aligned}
\]
代回 \(t=\sqrt[3]{1+\sqrt[4]x}\)。

（2）在全轴令 \(R=(1+x^4)^{\frac14},\ t=\frac xR\)，则
\[
\begin{aligned}
&|t|<1,\quad t'=\tfrac1{R^5},\\
&1-t^4=\tfrac1{R^4}.
\end{aligned}
\]
因此
\[\begin{aligned}
I&=\int\tfrac{\mathrm dt}{1-t^4}\\
&=\tfrac12\int\left(\tfrac1{1-t^2}+\tfrac1{1+t^2}\right)\,\mathrm dt\\
&=\tfrac14\ln\tfrac{1+t}{1-t}+\tfrac12\arctan t+C .
\end{aligned}\]
回代 \(t=\frac{x}{\sqrt[4]{1+x^4}}\)。该写法在 \(x=0\) 亦可直接求导。

（3）取 \(t=x-\frac12\)，\(u=t+\sqrt{t^2+\frac34}>0\)。分母等于 \(u+\frac12>0\)，故定义域为全轴。平方给 \(t=\frac{u^2-\frac34}{2u}\)，故
\[
\mathrm dx=(\tfrac12+\tfrac3{8u^2})\,\mathrm du .
\]
代入并进行部分分式分解，
\[
I=\int\left(\tfrac2{u+\frac12}-\tfrac3{2u}+\tfrac3{4u^2}\right)\,\mathrm du .
\]
所以 \(I=2\ln(u+\frac12)-\frac32\ln u-\frac3{4u}+C\)，其中 \(u=x-\frac12+\sqrt{x^2-x+1}\)。

（4）定义域 \(|x|<1\)。直接求导，
\[
\begin{aligned}
&\left(\tfrac{x}{\sqrt{1-x^4}}\right)'\\
&=(1-x^4)^{-\frac12}+2x^4(1-x^4)^{-\frac32}\\
&=\tfrac{1+x^4}{(1-x^4)^{\frac32}} .
\end{aligned}
\]
故积分为 \(\frac{x}{\sqrt{1-x^4}}+C\)。`,
      m`求 \(\int\frac{1-x^4}{(1+x^4)^{\frac32}}\,\mathrm dx\)。`,
      m`全轴上 \(F=x(1+x^4)^{-\frac12}\) 的导数为 \((1+x^4)^{-\frac12}-2x^4(1+x^4)^{-\frac32}\)，通分得被积函数。故答案 \(F+C\)。`,
      source(3,'第（2）问使用在全轴可导的换元，补齐负半轴和零点。')],
    [191,J,'周期函数与原函数的周期性',
      '周期函数的原函数是否还是周期函数？',
      '找一个原函数含有一次项的周期函数。若两者同时有周期，原函数在每周期后应回到同一高度。',
      m`不一定。取 \(f(x)=1\)。它对任意 \(T>0\) 都满足 \(f(x+T)=f(x)\)，但它的全部全轴原函数均为 \(F(x)=x+C\)。对任意 \(T>0\)，
\[
F(x+T)-F(x)=T>0,
\]
故不存在正周期。另一方面，\(\cos x\) 的原函数 \(\sin x+C\) 仍以 \(2\pi\) 为周期。`,
      m`判断：若 \(F'=f\) 在全轴成立，且 \(f\) 有周期 \(T>0\)，则 \(F(x+T)-F(x)\) 与 \(x\) 无关。`,
      m`正确。设 \(H(x)=F(x+T)-F(x)\)，则 \(H'(x)=f(x+T)-f(x)=0\)。由拉格朗日中值定理，\(H\) 在整个实轴为常函数。该常数为零时 \(T\) 也是 \(F\) 的周期。`,
      source(4)],
    [191,P,'正割与正弦商的递推',
      m`推导 \(n\) 为正整数时（1）\(\int\frac{\mathrm dx}{\cos^n x}\)；（2）\(\int\frac{\sin nx}{\sin x}\,\mathrm dx\) 的递推公式。`,
      '前者拆出正割平方去做分部，后者用正弦差把角度阶数降低 2。两个递推都交代起点。',
      m`（1）在每个 \(\cos x\ne0\) 的区间，记 \(J_n=\int\sec^n x\,\mathrm dx\)。当 \(n\ge2\)，取 \(u=\sec^{n-2}x\)、\(v=\tan x\)。分部后
\[
\begin{aligned}
J_n&=\sec^{n-2}x\tan x-(n-2)L,\\
L&=\int\sec^{n-2}x\tan^2x\,\mathrm dx\\&=J_n-J_{n-2}.
\end{aligned}
\]
故
\[
J_n=\tfrac{\sec^{n-2}x\tan x}{n-1}
+\tfrac{n-2}{n-1}J_{n-2}.
\]
起点 \(J_0=x,\ J_1=\ln|\sec x+\tan x|\)，各支常数最后加。

（2）在 \(\sin x\ne0\) 的各支，记 \(K_n=\int\frac{\sin nx}{\sin x}\,\mathrm dx\)。对 \(n\ge2\) 用
\[
\begin{aligned}
&\sin nx-\sin((n-2)x)\\
&=2\cos((n-1)x)\sin x .
\end{aligned}
\]
两边除以 \(\sin x\) 并积分得
\[
K_n=K_{n-2}+\tfrac{2}{n-1}\sin((n-1)x).
\]
其起点 \(K_0=0,\ K_1=x\)，积分常数归并。`,
      m`用递推公式计算 \(\int\frac{\sin5x}{\sin x}\,\mathrm dx\)。`,
      m`在每个 \(\sin x\ne0\) 的区间，\(K_5=K_3+\frac12\sin4x\)，\(K_3=K_1+\sin2x\)，故结果 \(x+\sin2x+\frac12\sin4x+C\)。`,source(5)],
  ]);
})();
