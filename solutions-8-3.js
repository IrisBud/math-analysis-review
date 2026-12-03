(() => {
  const m=String.raw;
  const C='calculation';
  const examples=[
    [183,C,'有理式的部分分式分解',
      m`对 \(R(x)=\frac{2x^4-x^3+4x^2+9x-10}{x^5+x^4-5x^3-2x^2+4x-8}\) 作部分分式分解。`,
      '先因式分解分母，对重因子逐级列项。消去分母后可代入根和其他简单点求系数。',
      m`令分子为 \(P\)，分母为 \(Q\)。因
\[
Q=(x-2)(x+2)^2(x^2-x+1),
\]
而 \(x^2-x+1=(x-\frac12)^2+\frac34>0\)，在 \(x\ne\pm2\) 上设
\[\begin{aligned}
R(x)
&=\tfrac{A_0}{x-2}+\tfrac{A_1}{x+2}\\
&\quad+\tfrac{A_2}{(x+2)^2}+\tfrac{Bx+D}{x^2-x+1}.
\end{aligned}\]
乘以 \(Q\) 得多项式恒等式。代 \(x=2\) 得 \(48=48A_0\)，代 \(x=-2\) 得 \(28=-28A_2\)，故 \(A_0=1,\ A_2=-1\)。将它们代回后再取 \(x=0,1,-1\)，得到
\[\begin{aligned}
A_1+2D&=4,\\
A_1+3B+3D&=2,\\
3A_1-B+D&=8.
\end{aligned}\]
解得 \(A_1=2,\ B=-1,\ D=1\)。故
\[\begin{aligned}
R(x)&=\tfrac1{x-2}+\tfrac2{x+2}\\
&\quad-\tfrac1{(x+2)^2}+\tfrac{1-x}{x^2-x+1}.
\end{aligned}\]
通分回验所得分子为 \(P\)。`,
      m`将 \(\frac{3x^2+1}{(x-1)^2(x+1)}\) 分解为部分分式。`,
      m`设为 \(\frac A{x-1}+\frac B{(x-1)^2}+\frac D{x+1}\)。通分后在 \(x=1,-1\) 分别得 \(B=2,D=1\)。在 \(x=0\) 得 \(1=-A+B+D\)，故 \(A=2\)。代回通分即验得，定义域排除 \(\pm1\)。`],
    [185,C,'二次因子的平方',
      m`求 \(\int\frac{x^2+1}{(x^2-2x+2)^2}\,\mathrm dx\)。`,
      '分子先拆成分母的一个因子和一次式，再把一次式拆成二次因子的导数与常数。',
      m`令 \(Q=x^2-2x+2=(x-1)^2+1>0,\ t=x-1\)，故定义域为全轴。因 \(x^2+1=Q+(2x-2)+1\)，
\[\begin{aligned}
I&=\int\tfrac{\mathrm dx}{Q}
+\int\tfrac{Q'}{Q^2}\,\mathrm dx+\int\tfrac{\mathrm dx}{Q^2}\\
&=\arctan t-\tfrac1Q+\int\tfrac{\mathrm dt}{(1+t^2)^2}.
\end{aligned}\]
由 §8.2 例 9（取 \(a=1\)），末项为 \(\frac{t}{2(1+t^2)}+\frac12\arctan t\)。回代并合并，
\[
I=\tfrac{x-3}{2Q}+\tfrac32\arctan(x-1)+C.
\]`,
      m`求 \(\int\frac{3x^2+2x+5}{(x^2+4)^2}\,\mathrm dx\)，分别积分拆出的三个部分。`,
      m`令 \(Q=x^2+4>0\)，把分子写成 \(3Q+Q'-7\)。所求在全轴化为
\[
\begin{aligned}
I&=3\int\tfrac{\mathrm dx}{Q}+\int\tfrac{Q'}{Q^2}\,\mathrm dx\\
&\quad-7\int\tfrac{\mathrm dx}{Q^2}.
\end{aligned}
\]
前两项分别为 \(\tfrac32\arctan(\tfrac x2)\)、\(-\tfrac1Q\)。按本章平方分母公式，第三项为 \(-\tfrac7{16}\arctan(\tfrac x2)-\tfrac{7x}{8Q}\)。合并得 \(\tfrac{17}{16}\arctan(\tfrac x2)-\tfrac{8+7x}{8Q}+C\)。`],
    [186,C,'半角正切把三角有理式化为有理式',
      m`求 \(\int\frac{1+\sin x}{\sin x(1+\cos x)}\,\mathrm dx\)。`,
      '取半角正切，原式在整数倍圆周率处已无定义，正切换元无需跨越这些点。',
      m`在 \(x\notin\pi\mathbb Z\) 的每段内令 \(t=\tan\frac x2\)，则 \(t\) 有限且非零。代入
\[\begin{aligned}
\sin x&=\tfrac{2t}{1+t^2},\qquad
\cos x=\tfrac{1-t^2}{1+t^2},\\
\mathrm dx&=\tfrac2{1+t^2}\,\mathrm dt .
\end{aligned}\]
分母 \(\sin x(1+\cos x)\) 化为 \(\frac{4t}{(1+t^2)^2}\)，分子 \(1+\sin x=\frac{(t+1)^2}{1+t^2}\)。因此所求为
\[
\begin{aligned}
&\tfrac12\int(t+2+\tfrac1t)\,\mathrm dt\\
&=\tfrac{t^2}4+t+\tfrac12\ln|t|+C .
\end{aligned}
\]
回代 \(t=\tan\frac x2\)，各段常数分别取。`,
      m`用半角正切求 \(\int\frac{\mathrm dx}{1-\cos x}\)（在原式各连通区间）。`,
      m`避开 \(2k\pi\)，由 \(1-\cos x=2\sin^2(\frac x2)\)，直接得 \(-\cot(\frac x2)+C\)。在半角正切有限且非零处，代入得 \(\int t^{-2}\,\mathrm dt=-\frac1t+C\)，与上式一致。半角正切的极点是原式的普通点，\(-\cot(\frac x2)\) 可直接求导越过这些点。`],
    [186,C,'三角有理式换元的断点',
      m`求 \(\int\frac{\mathrm dx}{a^2\sin^2x+b^2\cos^2x}\)，其中 \(ab\ne0\)。`,
      '用正切换元简单，但分母恒正，原题区间是全轴。应调整各支常数，使原函数在正切极点处接上。',
      m`令 \(A=|a|>0,\ B=|b|>0\)。在每个 \(J_k=(k\pi-\frac\pi2,k\pi+\frac\pi2)\) 上令 \(t=\tan x\)，于是
\[
\frac{\sec^2x\,\mathrm dx}{A^2\tan^2x+B^2}
=\tfrac{\mathrm dt}{A^2t^2+B^2}.
\]
分段积分为
\[
\begin{aligned}
&AB\,F(x)\\
&=\arctan(\tfrac AB\tan x)+k\pi.
\end{aligned}
\]
在 \(x=(k+\frac12)\pi\) 定义 \(F(x)=\frac{(k+\frac12)\pi}{AB}\)。由于相邻两支的极限正好相同，所以 \(F\) 连续。在各分段内，\(F'\) 等于原被积函数。跨接点取左右小闭段用拉格朗日中值定理，左右差商的极限都等于原被积函数在接点的值 \(\frac1{A^2}\)。故 \(F\) 在全轴为原函数，答案 \(F+C\)。`,
      m`求在全轴上的 \(\int\frac{\mathrm dx}{\sin^2x+\cos^2x}\)，解释用正切为何会出现分段常数。`,
      m`原式分母恒为 1，故为 \(x+C\)。若在 \(J_k=(k\pi-\frac\pi2,k\pi+\frac\pi2)\) 先取 \(t=\tan x\)，则该支原函数为 \(\arctan(\tan x)+C_k=x-k\pi+C_k\)。取 \(C_k=C+k\pi\)，各支就都等于 \(x+C\)，在接点按连续性补成同一函数。`],
    [186,C,'线性分式的平方根换元',
      m`求 \(\int\frac1x\sqrt{\frac{x+2}{x-2}}\,\mathrm dx\)。`,
      '平方根本身作新变量。先分清根式为实数的两段，变换后变量区间也不同。',
      m`在 \(x<-2\) 或 \(x>2\) 令 \(t=\sqrt{\frac{x+2}{x-2}}>0\)。则 \(t\ne1\)，且
\[\begin{aligned}
x&=\tfrac{2(t^2+1)}{t^2-1},\\
\mathrm dx&=-\tfrac{8t}{(t^2-1)^2}\,\mathrm dt .
\end{aligned}\]
代入 \(\frac{t\,\mathrm dx}{x}\)，化为
\[
\begin{aligned}
&\int\left(\tfrac2{1-t^2}-\tfrac2{1+t^2}\right)\,\mathrm dt\\
&=\ln\left|\tfrac{1+t}{1-t}\right|-2\arctan t+C.
\end{aligned}
\]
回代 \(t\)，两支常数独立。\(x=-2\) 处原式为零，负支原函数可连续延到此点，并由左导数验证。`,
      m`求 \(\int \sqrt{\frac{x+1}{x-1}}\,\frac{\mathrm dx}{x-1}\)。`,
      m`在 \(x<-1\) 或 \(x>1\)，令 \(t=\sqrt{\frac{x+1}{x-1}}\)，有 \(x=\frac{t^2+1}{t^2-1}\)、\(x-1=\frac2{t^2-1}\)、\(\mathrm dx=-\frac{4t}{(t^2-1)^2}\,\mathrm dt\)。化为 \(\int[-2+\frac2{1-t^2}]\,\mathrm dt\)，故为 \(-2t+\ln|\frac{1+t}{1-t}|+C\)。回代并可将负支延到 \(x=-1\)。`],
    [187,C,'根式因式分解后的有理化',
      m`求 \(\int\frac{\mathrm dx}{(1+x)\sqrt{2+x-x^2}}\)。`,
      '根式可分解为两个一次因式。把它们的比值开平方，分母和微分能大量约去。',
      m`由 \(2+x-x^2=(1+x)(2-x)\)，实定义域为 \(-1<x<2\)。令 \(t=\sqrt{\frac{1+x}{2-x}}>0\)，则
\[\begin{aligned}
x&=\tfrac{2t^2-1}{1+t^2},\\
1+x&=\tfrac{3t^2}{1+t^2},\\
\mathrm dx&=\tfrac{6t}{(1+t^2)^2}\,\mathrm dt.
\end{aligned}\]
因 \(1+x>0\)，原被积函数等于 \(\frac{t}{(1+x)^2}\)。代入化为 \(\int\frac2{3t^2}\,\mathrm dt=-\frac2{3t}+C\)，回代得
\[
-\tfrac23\sqrt{\tfrac{2-x}{1+x}}+C.
\]`,
      m`求 \(\int\frac{\mathrm dx}{(3-x)\sqrt{(x+1)(3-x)}}\)。`,
      m`在 \(-1<x<3\) 令 \(t=\sqrt{\frac{x+1}{3-x}}\)，由 \(t^2=\frac{x+1}{3-x}\) 得 \(t'=\frac{2}{(3-x)\sqrt{(x+1)(3-x)}}\)。所以积分为 \(\frac12\sqrt{\frac{x+1}{3-x}}+C\)。`],
    [187,C,'两种方法处理根式与 x 的乘积',
      m`求 \(\int\frac{\mathrm dx}{x\sqrt{x^2-2x-3}}\)，分别用三角换元、欧拉换元。`,
      '先完成平方并分支。欧拉换元则利用根式与线性项相减后，平方时最高次项消去。',
      m`令 \(S=\sqrt{x^2-2x-3}\)。定义域为 \(x<-1\) 或 \(x>3\)。

三角换元：在每支固定 \(\sigma=\operatorname{sgn}(x-1)\)，令 \(x-1=2\sigma\sec\theta\)，\(0<\theta<\frac\pi2\)。于是 \(S=2\tan\theta\)，且原积分化为 \(\int\frac{\mathrm d\theta}{2+\sigma\cos\theta}\)。再取 \(t=\tan\frac{\theta}{2}\)，则
\[
I=\int\tfrac{2\,\mathrm dt}{(2+\sigma)+(2-\sigma)t^2}.
\]
因 \((2+\sigma)(2-\sigma)=3\)，积分为
\[
\tfrac2{\sqrt3}\arctan\left(t\sqrt{\tfrac{2-\sigma}{2+\sigma}}\right)+C .
\]
回代 \(t=\frac{S}{|x-1|+2}\)。

欧拉换元：令 \(w=S-x\)，于是 \(S=x+w\)。平方后
\[
2x(w+1)=-(w^2+3).
\]
故 \(w+1\ne0\)。又 \(w'=-\frac{w+1}{S}\)，所以 \(\frac{2w'}{w^2+3}=\frac1{xS}\)。于是同一个积分也可写成
\[
\tfrac2{\sqrt3}\arctan(\tfrac{S-x}{\sqrt3})+C.
\]
两个公式的导数在每支上均等于原式，彼此只差一个常数。`,
      m`用欧拉换元 \(t=\sqrt{x^2+4}-x\) 求 \(\int\frac{x}{x+\sqrt{x^2+4}}\,\mathrm dx\)。`,
      m`设 \(S=\sqrt{x^2+4}>|x|\)，故被积式在全轴有定义。由 \(t=S-x>0\) 和 \(t(S+x)=4\)，得到 \(x=\tfrac2t-\tfrac t2\)，\(S+x=\tfrac4t\)，以及 \(\mathrm dx=(-\tfrac2{t^2}-\tfrac12)\mathrm dt\)。于是
\[\begin{aligned}
&I=\int(\tfrac12-\tfrac{t^2}8)(-\tfrac2{t^2}-\tfrac12)\,\mathrm dt\\
&=\int(-\tfrac1{t^2}+\tfrac{t^2}{16})\,\mathrm dt\\
&=\tfrac1t+\tfrac{t^3}{48}+C .
\end{aligned}\]
回代 \(t=S-x\) 即可。`],
  ];
  window.addTextbookQuestions('8.3','example',examples);

  window.addTextbookQuestions('8.3','exercise',[
    [189,C,'六个有理函数积分',
      m`求下列不定积分。
（1）\(\int\frac{x^3}{x-1}\,\mathrm dx\)。
（2）\(\int\frac{x-2}{x^2-7x+12}\,\mathrm dx\)。
（3）\(\int\frac{\mathrm dx}{1+x^3}\)。
（4）\(\int\frac{\mathrm dx}{1+x^4}\)。
（5）\(\int\frac{\mathrm dx}{(x-1)(x^2+1)^2}\)。
（6）\(\int\frac{x-2}{(2x^2+2x+1)^2}\,\mathrm dx\)。`,
      '假分式先做除法。二次因式的分子拆成它的导数加常数，分别化成对数、反正切或二次分母平方的积分。',
      m`（1）在 \(x\ne1\) 的各区间，
\[
\tfrac{x^3}{x-1}=x^2+x+1+\tfrac1{x-1}.
\]
逐项积分得 \(\frac{x^3}{3}+\frac{x^2}{2}+x+\ln|x-1|+C\)。

（2）在 \(x\ne3,4\) 的各区间，分母分解为 \((x-3)(x-4)\)。通分可验
\[
\tfrac{x-2}{(x-3)(x-4)}=-\tfrac1{x-3}+\tfrac2{x-4}.
\]
因此为 \(-\ln|x-3|+2\ln|x-4|+C\)。

（3）令 \(Q=x^2-x+1=(x-\frac12)^2+\frac34>0\)。在 \(x\ne-1\) 各区间分解，
\[\begin{aligned}
\tfrac1{1+x^3}
&=\tfrac1{3(x+1)}+\tfrac{2-x}{3Q}\\
&=\tfrac1{3(x+1)}-\tfrac{Q'}{6Q}+\tfrac1{2Q}.
\end{aligned}\]
故积分为
\[\begin{aligned}
&\tfrac13\ln|x+1|-\tfrac16\ln Q\\
&\qquad+\tfrac1{\sqrt3}\arctan(\tfrac{2x-1}{\sqrt3})+C.
\end{aligned}\]

（4）令 \(Q_\pm=x^2\pm\sqrt2\,x+1>0\)，则 \(1+x^4=Q_+Q_-\) 且
\[
\tfrac1{1+x^4}
=\tfrac{x+\sqrt2}{2\sqrt2\,Q_+}+\tfrac{-x+\sqrt2}{2\sqrt2\,Q_-}.
\]
把分子分别改写为 \(\frac12Q_+'+\frac{\sqrt2}{2}\) 与 \(-\frac12Q_-'+\frac{\sqrt2}{2}\)。再由
\(Q_\pm=(x\pm\frac1{\sqrt2})^2+\frac12\) 得全轴上的原函数
\[\begin{aligned}
&\tfrac1{4\sqrt2}\ln\tfrac{Q_+}{Q_-}\\
&+\tfrac1{2\sqrt2}\arctan(\sqrt2x+1)\\
&+\tfrac1{2\sqrt2}\arctan(\sqrt2x-1)+C .
\end{aligned}\]

（5）设 \(Q=1+x^2\)。在 \(x\ne1\) 的各支，由通分验证
\[
\tfrac1{(x-1)Q^2}
=\tfrac1{4(x-1)}-\tfrac{x+1}{4Q}-\tfrac{x+1}{2Q^2}.
\]
含 \(x\) 的两项以 \(u=1+x^2\) 凑微分。其余由 \(\int\frac{\mathrm dx}{Q}=\arctan x\)、\(\int\frac{\mathrm dx}{Q^2}=\frac{x}{2Q}+\frac12\arctan x\) 计算。合并得
\[\begin{aligned}
&\tfrac14\ln|x-1|-\tfrac18\ln Q\\
&\qquad+\tfrac{1-x}{4Q}-\tfrac12\arctan x+C .
\end{aligned}\]

（6）全轴上令 \(t=2x+1\)，则 \(2x^2+2x+1=\frac12(1+t^2)\)。积分化为
\[
\int\tfrac{t-5}{(1+t^2)^2}\,\mathrm dt.
\]
分子的 \(t\) 项用 \(1+t^2\) 作新变量，常数项用平方分母公式，得到
\[\begin{aligned}
&-\tfrac1{2(1+t^2)}\\
&\quad-\tfrac52\left(\tfrac{t}{1+t^2}+\arctan t\right)+C .
\end{aligned}\]
回代 \(t=2x+1\)。`,
      m`求 \(\int\frac{2x+5}{(x-2)(x^2+1)}\,\mathrm dx\)。`,
      m`通分解得分解式 \(\frac{9}{5(x-2)}+\frac{-9x-8}{5(x^2+1)}\)。在 \(x\ne2\) 的各支逐项积分得 \(\frac95\ln|x-2|-\frac9{10}\ln(x^2+1)-\frac85\arctan x+C\)。`,
      {description:'与旧习题详解 `8.3 第 1 题逐问对应（资料印刷 250–251 页，文件名标注第五版）。'}],
    [189,C,'六个可化有理式的积分',
      m`求下列不定积分。
（1）\(\int\frac{\mathrm dx}{5-3\cos x}\)。
（2）\(\int\frac{\mathrm dx}{2+\sin^2x}\)。
（3）\(\int\frac{\mathrm dx}{1+\tan x}\)。
（4）\(\int\frac{x^2}{\sqrt{1+x-x^2}}\,\mathrm dx\)。
（5）\(\int\frac{\mathrm dx}{\sqrt{x^2+x}}\)。
（6）\(\int\frac1{x^2}\sqrt{\frac{1-x}{1+x}}\,\mathrm dx\)。`,
      '三角换元可能引入原式没有的断点。对公分母恒正的题，说明如何在断点拼接；根式题先找实定义区间。',
      m`（1）分母 \(\ge2\)，原式在全轴连续。对 \((2k-1)\pi<x<(2k+1)\pi\)，取 \(t=\tan\frac x2\)，用半角公式得
\[
\begin{aligned}
&I=\int\tfrac{2\,\mathrm dt}{2+8t^2}\\
&=\tfrac12\arctan(2t)+C.
\end{aligned}
\]
一个全轴原函数在第 \(k\) 段取 \(\frac12\arctan(2t)+\frac{k\pi}{2}\)，在 \(x=(2k+1)\pi\) 连续补为 \(\frac{(2k+1)\pi}{4}\)。该点两侧由中值定理知导数均为 \(\frac18\)，等于原被积函数的值。常数可在全轴统一加。

（2）分母 \(\ge2\)。在 \(k\pi-\frac\pi2<x<k\pi+\frac\pi2\)，令 \(t=\tan x\)，有
\[
\begin{aligned}
&I=\int\tfrac{\mathrm dt}{2+3t^2}\\
&=\tfrac1{\sqrt6}\arctan(\sqrt{\tfrac32}\,t)+C .
\end{aligned}
\]
在第 \(k\) 段加 \(\frac{k\pi}{\sqrt6}\)，相邻支在 \(x=(k+\frac12)\pi\) 的共同极限为 \(\frac{(k+\frac12)\pi}{\sqrt6}\)。以该极限补点，由中值定理验证接点的导数等于原被积函数值 \(\frac13\)。故可用这一拼接在全轴积分。

（3）原式要求 \(\cos x\ne0\) 且 \(\cos x+\sin x\ne0\)。在每个定义区间，
\[
\tfrac1{1+\tan x}=\tfrac12+\tfrac12
\tfrac{\cos x-\sin x}{\cos x+\sin x}.
\]
取 \(u=\cos x+\sin x\)，故为 \(\frac x2+\frac12\ln|\cos x+\sin x|+C\)。原式在正切无定义的点仍不定义。

（4）设 \(t=x-\frac12\)、\(a=\frac{\sqrt5}{2}\) 和 \(S=\sqrt{a^2-t^2}\)，须 \(|t|<a\)。由于 \(x^2=t^2+t+\frac14\)，分别计算
\[
\begin{aligned}
&\int\tfrac{t^2}{S}\,\mathrm dt\\
&=\tfrac{a^2}{2}\arcsin(\tfrac ta)-\tfrac12tS,\\
&\int\tfrac tS\,\mathrm dt=-S,\\
&\int\tfrac{\mathrm dt}{S}=\arcsin(\tfrac ta).
\end{aligned}
\]
第一式由 \(t^2=a^2-S^2\) 与半圆根式的积分得到。合并得 \(\frac78\arcsin(\frac ta)-(1+\frac t2)S+C\)，回代。

（5）定义域 \(x<-1\) 或 \(x>0\)。令 \(t=x+\frac12\)，根式成为 \(S=\sqrt{t^2-\frac14}\)。由 §8.2 例 8 两支公式，原函数为 \(\ln|t+S|+C\)，回代 \(t\)。两个区间的常数独立。

（6）在 \(-1<x<1,\ x\ne0\) 令 \(t=\sqrt{\frac{1-x}{1+x}}>0\)，且 \(t\ne1\)。反解 \(x=\frac{1-t^2}{1+t^2}\)，\(\mathrm dx=-\frac{4t}{(1+t^2)^2}\,\mathrm dt\)，于是化为
\[
I=-4\int\tfrac{t^2}{(1-t^2)^2}\,\mathrm dt .
\]
由 \(\big(\frac{t}{1-t^2}\big)'=\frac{1+t^2}{(1-t^2)^2}\)，拆成该导数的 \(-2\) 倍与 \(\frac2{1-t^2}\) 之和。故
\[
I=-\tfrac{2t}{1-t^2}+
\ln\left|\tfrac{1+t}{1-t}\right|+C.
\]
回代 \(t\)，遇 \(x=0\) 分支常数独立。\(x=1\) 端点可连续补值，左导数为 0。`,
      m`求 \(\int\frac{\mathrm dx}{3+\cos x}\) 在全实轴上的原函数，注明正切半角分支。`,
      m`在 \((2k-1)\pi<x<(2k+1)\pi\)，令 \(t=\tan\frac x2\)，积分为 \(\int\frac{\mathrm dt}{2+t^2}=\frac1{\sqrt2}\arctan(\frac t{\sqrt2})\)。在第 \(k\) 段补 \(\frac{k\pi}{\sqrt2}\)，在奇数倍 \(\pi\) 按相等的左右极限补值；由中值定理接点导数为 \(\frac12\)。再为全轴统一加 \(C\)。`,
      {description:'与旧习题详解 `8.3 第 2 题逐问对应（资料印刷 251–252 页）。补出（1）（2）的全轴拼接，并处理（5）（6）的定义区间。'}],
  ]);
})();
