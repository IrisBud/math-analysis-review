(() => {
 const R=String.raw;
 const pages=['95','95','96','96','96','96–97','98','98','98','98–99','99','99'];
 function add(n,type,focus,statement,solution,exam,guidance,variant,variantSolution){
   const p=pages[n-1];
   const pdf=p.split('–').map(page=>Number(page)+13).join('–');
   window.REVIEW_SOLUTIONS['5.2:example:'+n]={type,focus,statement,solution,exam,guidance,variant,variantSolution,
     reference:'华师大《数学分析》第六版上册 §5.2 例 '+n+'，印刷第 '+p+' 页（PDF 第 '+pdf+' 页）。',
     solutionSource:'对照第六版例题，补写定义域或原书留给读者的步骤。',
     variantSource:'自编，围绕本例中用到的求导法则。',
     verification:'题面、答案资料与数学步骤已逐题核对。'};
 }
 add(1,'calculation','导数的线性法则',
  R`设 \(f(x)=x^3+5x^2-9x+\pi\)，求 \(f'(x)\)。`,
  R`各项都在全轴可导，可按线性法则拆开；常数项贡献为 0。

对任意实数 \(x\)，由和差及常数倍的求导法则，
\[
\begin{aligned}
&f'(x)\\
&=(x^3)'+5(x^2)'-9(x)'+(\pi)'\\
&=3x^2+10x-9+0\\
&=3x^2+10x-9.
\end{aligned}
\]`,
  R`对任意实数 \(x\)，由和差及常数倍的求导法则，
\[
\begin{aligned}
&f'(x)\\
&=(x^3)'+5(x^2)'-9(x)'+(\pi)'\\
&=3x^2+10x-9+0\\
&=3x^2+10x-9.
\end{aligned}
\]`,
  '先展开线性组合，常数项的导数为零。',
  R`若 \(P(x)=x^4+ax^2+bx+c\) 在 \(x=1,-1\) 的导数都为零，求 \(a,b\)，并判断能否唯一确定 \(c\)。`,
  R`由 \(P'(x)=4x^3+2ax+b\) 得方程 \(4+2a+b=0,-4-2a+b=0\)。解得 \(a=-2,b=0\)。常数 \(c\) 不进入导数，任意取值。`);
 add(2,'calculation','乘积法则与点值简化',
  R`设 \(y=\cos x\ln x\)，求 \(\left.y'\right|_{x=\pi}\)。`,
  R`先在对数的定义域内求导，再代入指定点。乘积的两个因子都要分别求导一次。

在 \(x>0\) 时，\(\cos x\) 与 \(\ln x\) 可导。由乘积法则，
\[
y'=(-\sin x)\ln x+\cos x\cdot\tfrac1x .
\]
由 \(\sin\pi=0,\ \cos\pi=-1\)，得 \(y'(\pi)=-\tfrac1\pi\)。`,
  R`在 \(x>0\) 时，\(\cos x\) 与 \(\ln x\) 可导。由乘积法则，
\[
y'=(-\sin x)\ln x+\cos x\cdot\tfrac1x .
\]
由 \(\sin\pi=0,\ \cos\pi=-1\)，得 \(y'(\pi)=-\tfrac1\pi\)。`,
  '分别让每个因子求导，另一个因子保持不变。',
  R`设 \(u,v\) 在 \(a\) 可导且 \(u(a)=v(a)=0\)。求 \((uv)'(a)\)，并求 \(\lim_{x\to a}\frac{u(x)v(x)}{(x-a)^2}\)。`,
  R`由乘积法则，第一个所求为 0。对去心点把第二式拆成两个差商之积，分别趋于 \(u'(a)\) 和 \(v'(a)\)，故其极限为 \(u'(a)v'(a)\)。`);
 add(3,'proof','负整数幂与倒数法则',
  R`证明 \((x^{-n})'=-nx^{-n-1}\)，其中 \(n\) 为正整数。`,
  R`将负整数幂写成倒数。在 \(x=0\) 时原函数无定义，求导只在两侧开区间内进行。

设 \(n\) 为正整数。若 \(x\ne0\)，\(x^n\ne0\) 且 \((x^n)'=nx^{n-1}\)。由倒数求导法则，
\[\begin{aligned}
(x^{-n})'&=\left(\tfrac1{x^n}\right)'\\
&=-\tfrac{nx^{n-1}}{(x^n)^2}
=-nx^{-n-1}.
\end{aligned}\]
故公式在 \(x\ne0\) 的全部点成立。`,
  R`设 \(n\) 为正整数。若 \(x\ne0\)，\(x^n\ne0\) 且 \((x^n)'=nx^{n-1}\)。由倒数求导法则，
\[\begin{aligned}
(x^{-n})'&=\left(\tfrac1{x^n}\right)'\\
&=-\tfrac{nx^{n-1}}{(x^n)^2}
=-nx^{-n-1}.
\end{aligned}\]
故公式在 \(x\ne0\) 的全部点成立。`,
  '负整数次幂是正整数幂的倒数，先把定义域写出来。',
  R`给定正整数 \(n\)，求 \(F(x)=x^{-n}+x^n\) 在所有非零实数中的稳定点。`,
  R`\(F'(x)=-nx^{-n-1}+nx^{n-1}=nx^{-n-1}(x^{2n}-1)\)。前因子非零，故零点恰为 \(x=\pm1\)。`);
 add(4,'proof','正切、余切与商法则',
  R`证明 \((\tan x)'=\sec^2x\)，\((\cot x)'=-\csc^2x\)。`,
  R`将两个函数写成正弦和余弦之商。两式各有自己的分母限制，分子符号来自余弦导数。

（正切）当 \(\cos x\ne0\) 时，
\[\begin{aligned}
(\tan x)'&=\left(\tfrac{\sin x}{\cos x}\right)'\\
&=\tfrac{\cos^2x+\sin^2x}{\cos^2x}
=\sec^2x .
\end{aligned}\]

（余切）当 \(\sin x\ne0\) 时，
\[\begin{aligned}
(\cot x)'&=\left(\tfrac{\cos x}{\sin x}\right)'\\
&=\tfrac{-\sin^2x-\cos^2x}{\sin^2x}
=-\csc^2x .
\end{aligned}\]`,
  R`（正切）当 \(\cos x\ne0\) 时，
\[\begin{aligned}
(\tan x)'&=\left(\tfrac{\sin x}{\cos x}\right)'\\
&=\tfrac{\cos^2x+\sin^2x}{\cos^2x}
=\sec^2x .
\end{aligned}\]

（余切）当 \(\sin x\ne0\) 时，
\[\begin{aligned}
(\cot x)'&=\left(\tfrac{\cos x}{\sin x}\right)'\\
&=\tfrac{-\sin^2x-\cos^2x}{\sin^2x}
=-\csc^2x .
\end{aligned}\]`,
  '商法则分子先写分子导数乘分母，再减去反过来的乘积。',
  R`求出 \((0,\frac\pi2)\) 内 \(\tan x+\cot x\) 的稳定点。`,
  R`导数为 \(\sec^2x-\csc^2x\)。等于 0 意味着正的 \(\sin x,\cos x\) 相等，故该区间唯一解是 \(x=\frac\pi4\)。`);
 add(5,'proof','正割、余割与倒数法则',
  R`证明 \((\sec x)'=\sec x\tan x\)，\((\csc x)'=-\csc x\cot x\)。`,
  R`正割和余割分别是余弦和正弦的倒数。先对倒数求导，然后把分式写为基本函数的乘积。

（正割）在 \(\cos x\ne0\) 时，由 \((\cos x)'=-\sin x\)，有
\[
\begin{aligned}
&(\sec x)'=\tfrac{\sin x}{\cos^2x}\\
&=\tfrac1{\cos x}\tfrac{\sin x}{\cos x}=\sec x\tan x.
\end{aligned}
\]

（余割）在 \(\sin x\ne0\) 时，由 \((\sin x)'=\cos x\)，有
\[
\begin{aligned}
&(\csc x)'=-\tfrac{\cos x}{\sin^2x}\\
&=-\tfrac1{\sin x}\tfrac{\cos x}{\sin x}=-\csc x\cot x.
\end{aligned}
\]`,
  R`（正割）在 \(\cos x\ne0\) 时，由 \((\cos x)'=-\sin x\)，有
\[
\begin{aligned}
&(\sec x)'=\tfrac{\sin x}{\cos^2x}\\
&=\tfrac1{\cos x}\tfrac{\sin x}{\cos x}=\sec x\tan x.
\end{aligned}
\]

（余割）在 \(\sin x\ne0\) 时，由 \((\sin x)'=\cos x\)，有
\[
\begin{aligned}
&(\csc x)'=-\tfrac{\cos x}{\sin^2x}\\
&=-\tfrac1{\sin x}\tfrac{\cos x}{\sin x}=-\csc x\cot x.
\end{aligned}
\]`,
  '先对原分母求导。正割和余割的负号来源不同。',
  R`在 \(\cos x\ne0\) 时，化简 \(\frac{1}{\sec x+\tan x}\)，再求导。`,
  R`\((\sec x+\tan x)(\sec x-\tan x)=1\)，所以原式恒等于 \(\sec x-\tan x\)。导数是 \(\sec x\tan x-\sec^2x\)。教材中的定义域保证整个化简合法。`);
 add(6,'proof','指数与反三角函数的反函数求导',
  R`证明（1）\((a^x)'=a^x\ln a\)（\(a>0,a\ne1\)），特别 \((e^x)'=e^x\)；（2）\((\arcsin x)'=\frac1{\sqrt{1-x^2}}\)，\((\arccos x)'=-\frac1{\sqrt{1-x^2}}\)；（3）\((\arctan x)'=\frac1{1+x^2}\)，\((\operatorname{arccot} x)'=-\frac1{1+x^2}\)。`,
  R`先写出反函数所对应的连续严格单调分支。只有该分支的原函数导数非零，才能在对应点取倒数。

（1）\(a>0,\ a\ne1\)。令 \(y=a^x>0\)，则 \(x=\log_a y\)。对数在正半轴连续严格单调，且 \(\tfrac{\mathrm dx}{\mathrm dy}=\tfrac1{y\ln a}\ne0\)，故
\[
(a^x)'=\tfrac{\mathrm dy}{\mathrm dx}
=y\ln a=a^x\ln a .
\]
取 \(a=e\) 得 \((e^x)'=e^x\)。

（2）若 \(|x|<1\)，令 \(y=\arcsin x\in(-\tfrac\pi2,\tfrac\pi2)\)。正弦在此严格递增且
\[
\tfrac{\mathrm dx}{\mathrm dy}=\cos y
=\sqrt{1-x^2}>0 .
\]
取倒数得 \((\arcsin x)'=\tfrac1{\sqrt{1-x^2}}\)。令 \(z=\arccos x\in(0,\pi)\)，余弦在此严格递减，且 \(\tfrac{\mathrm dx}{\mathrm dz}=-\sin z=-\sqrt{1-x^2}\ne0\)，故 \((\arccos x)'=-\tfrac1{\sqrt{1-x^2}}\)。端点的反三角函数有定义。正弦与余弦在相应原值端点的单侧差商趋于 0，且差商在与端点不同处非零，所以其反函数的单侧差商无有限极限。

（3）令 \(y=\arctan x\in(-\tfrac\pi2,\tfrac\pi2)\)，则 \(x=\tan y\)，正切在该区间严格递增且
\[
\tfrac{\mathrm dx}{\mathrm dy}=1+\tan^2 y=1+x^2>0.
\]
故 \((\arctan x)'=\tfrac1{1+x^2}\)。令 \(z=\operatorname{arccot}x\in(0,\pi)\)，余切在该区间严格递减且 \(\tfrac{\mathrm dx}{\mathrm dz}=-(1+\cot^2z)=-(1+x^2)\ne0\)，所以 \((\operatorname{arccot}x)'=-\tfrac1{1+x^2}\)。这两个导数公式均在全轴成立。`,
  R`（1）\(a>0,\ a\ne1\)。令 \(y=a^x>0\)，则 \(x=\log_a y\)。对数在正半轴连续严格单调，且 \(\tfrac{\mathrm dx}{\mathrm dy}=\tfrac1{y\ln a}\ne0\)，故
\[
(a^x)'=\tfrac{\mathrm dy}{\mathrm dx}
=y\ln a=a^x\ln a .
\]
取 \(a=e\) 得 \((e^x)'=e^x\)。

（2）若 \(|x|<1\)，令 \(y=\arcsin x\in(-\tfrac\pi2,\tfrac\pi2)\)。正弦在此严格递增且
\[
\tfrac{\mathrm dx}{\mathrm dy}=\cos y
=\sqrt{1-x^2}>0 .
\]
取倒数得 \((\arcsin x)'=\tfrac1{\sqrt{1-x^2}}\)。令 \(z=\arccos x\in(0,\pi)\)，余弦在此严格递减，且 \(\tfrac{\mathrm dx}{\mathrm dz}=-\sin z=-\sqrt{1-x^2}\ne0\)，故 \((\arccos x)'=-\tfrac1{\sqrt{1-x^2}}\)。端点的反三角函数有定义。正弦与余弦在相应原值端点的单侧差商趋于 0，且差商在与端点不同处非零，所以其反函数的单侧差商无有限极限。

（3）令 \(y=\arctan x\in(-\tfrac\pi2,\tfrac\pi2)\)，则 \(x=\tan y\)，正切在该区间严格递增且
\[
\tfrac{\mathrm dx}{\mathrm dy}=1+\tan^2 y=1+x^2>0.
\]
故 \((\arctan x)'=\tfrac1{1+x^2}\)。令 \(z=\operatorname{arccot}x\in(0,\pi)\)，余切在该区间严格递减且 \(\tfrac{\mathrm dx}{\mathrm dz}=-(1+\cot^2z)=-(1+x^2)\ne0\)，所以 \((\operatorname{arccot}x)'=-\tfrac1{1+x^2}\)。这两个导数公式均在全轴成立。`,
  '先选严格单调的主值区间，再在反函数所对应的原像点取导数倒数。',
  R`设 \(g\) 是 \(F(t)=t+t^3\) 的反函数。求 \(g(2)\) 和 \(g'(2)\)，并说明为什么导数公式可用。`,
  R`\(F\) 在实轴严格递增，连续且两端极限分别为正负无穷，所以反函数存在。\(F(1)=2\)，故 \(g(2)=1\)。\(F'(1)=4\ne0\)，反函数求导得 \(g'(2)=\frac14\)。`);
 add(7,'calculation','链式法则的内层因子',
  R`设 \(y=\sin(x^2)\)，求 \(y'\)。`,
  R`外层正弦和内层平方都在全轴可导。外层求导后仍用原内层作自变量。

令 \(u=x^2\)，则 \(y=\sin u\)。由链式法则，
\[
\begin{aligned}
y'&=\cos u\cdot u'\\
&=\cos(x^2)\cdot2x=2x\cos(x^2).
\end{aligned}
\]`,
  R`令 \(u=x^2\)，则 \(y=\sin u\)。由链式法则，
\[
\begin{aligned}
y'&=\cos u\cdot u'\\
&=\cos(x^2)\cdot2x=2x\cos(x^2).
\end{aligned}
\]`,
  '外层导数要在内层值求出，还须乘内层导数。',
  R`设 \(F(x)=\sin(x^2)-\sin((x-1)^2)\)，不求稳定点全集，证明 \(x=\frac12\) 处导数为 \(2\cos(\frac14)\)。`,
  R`分别求导，\(F'(x)=2x\cos(x^2)-2(x-1)\cos((x-1)^2)\)。在 \(x=\frac12\)，两个余弦作用在同一个值 \(\frac14\)，系数之和是 2。`);
 add(8,'proof','实指数幂函数的求导',
  R`设 \(\alpha\in\mathbb R\)，求 \(y=x^\alpha\)（\(x>0\)）的导数。`,
  R`正底数使实幂可用指数和自然对数表示。这能统一处理任意实指数。

对 \(x>0\)，令 \(u=\alpha\ln x\)，则 \(x^\alpha=e^u\)，且 \(u'=\tfrac\alpha x\)。由链式法则，
\[
y'=e^{u}u'=x^\alpha\cdot\tfrac\alpha x
=\alpha x^{\alpha-1}.
\]
当 \(\alpha=0\) 时，原函数恒为 1，导数为 0，也符合公式。`,
  R`对 \(x>0\)，令 \(u=\alpha\ln x\)，则 \(x^\alpha=e^u\)，且 \(u'=\tfrac\alpha x\)。由链式法则，
\[
y'=e^{u}u'=x^\alpha\cdot\tfrac\alpha x
=\alpha x^{\alpha-1}.
\]
当 \(\alpha=0\) 时，原函数恒为 1，导数为 0，也符合公式。`,
  '一般实指数借助指数和对数复合；先保证自变量为正。',
  R`设 \(F(x)=|x|^\alpha\) 当 \(x\ne0\)，\(F(0)=0\)，其中 \(\alpha>0\)。求非零处的导数，并确定何时在 0 可导。`,
  R`非零时 \(F'(x)=\alpha|x|^{\alpha-1}\operatorname{sgn}x\)。零点差商为 \(\operatorname{sgn}(h)|h|^{\alpha-1}\)。当 \(\alpha>1\) 两侧都趋零；等于 1 时两侧为相反的常值；小于 1 时绝对值发散。故仅 \(\alpha>1\) 时在 0 可导。`);
 add(9,'calculation','单层根式的链式法则',
  R`设 \(f(x)=\sqrt{x^2+1}\)，求 \(f'(0),f'(1)\)。`,
  R`根式内层至少为 1，所以开方在任一点都可按链式法则求导。

令 \(u=x^2+1>0\)。由 \(u'=2x\)，
\[
f'(x)=\tfrac1{2\sqrt u}\cdot2x
=\tfrac{x}{\sqrt{x^2+1}} .
\]
代入两个点得 \(f'(0)=0,\ f'(1)=\tfrac1{\sqrt2}\)。`,
  R`令 \(u=x^2+1>0\)。由 \(u'=2x\)，
\[
f'(x)=\tfrac1{2\sqrt u}\cdot2x
=\tfrac{x}{\sqrt{x^2+1}} .
\]
代入两个点得 \(f'(0)=0,\ f'(1)=\tfrac1{\sqrt2}\)。`,
  '先写一般导式，再代入指定点。',
  R`设 \(f(x)=\sqrt{x^2+c}\)，\(c>0\)。求图形中切线斜率为 \(\frac12\) 的点。`,
  R`导数是 \(\frac{x}{\sqrt{x^2+c}}\)，指定正斜率要求 \(x>0\)。平方解得 \(4x^2=x^2+c\)，所以 \(x=\sqrt{\frac c3}\)，纵坐标为 \(2\sqrt{\frac c3}\)。`);
 add(10,'calculation','多层复合与化简',
  R`求导：（1）\(f(x)=\ln(x+\sqrt{1+x^2})\)；（2）\(f(x)=\tan^2(\frac1x)\)。`,
  R`第一问要检查对数真数为正，化简时才能约去。第二问有三层，依次写倒数、正切和平方的导数。

（1）记 \(S=\sqrt{1+x^2}\)。因 \(S>|x|\)，有 \(x+S>0\) 且 \(S'=\tfrac xS\)。由链式法则，
\[
\begin{aligned}
&f'(x)=\tfrac{1+\tfrac xS}{x+S}\\
&=\tfrac{S+x}{S(x+S)}=\tfrac1S\\
&=\tfrac1{\sqrt{1+x^2}},
\end{aligned}
\]
适用于全实轴。

（2）在 \(x\ne0,\ \cos(\tfrac1x)\ne0\) 时，令 \(u=\tfrac1x,\ v=\tan u\)。则 \(u'=-\tfrac1{x^2}\)，\(v'=\sec^2u\cdot u'\)，故
\[\begin{aligned}
f'(x)&=2v\,v'\\
&=-\tfrac2{x^2}\tan(\tfrac1x)\sec^2(\tfrac1x).
\end{aligned}\]`,
  R`（1）记 \(S=\sqrt{1+x^2}\)。因 \(S>|x|\)，有 \(x+S>0\) 且 \(S'=\tfrac xS\)。由链式法则，
\[
\begin{aligned}
&f'(x)=\tfrac{1+\tfrac xS}{x+S}\\
&=\tfrac{S+x}{S(x+S)}=\tfrac1S\\
&=\tfrac1{\sqrt{1+x^2}},
\end{aligned}
\]
适用于全实轴。

（2）在 \(x\ne0,\ \cos(\tfrac1x)\ne0\) 时，令 \(u=\tfrac1x,\ v=\tan u\)。则 \(u'=-\tfrac1{x^2}\)，\(v'=\sec^2u\cdot u'\)，故
\[\begin{aligned}
f'(x)&=2v\,v'\\
&=-\tfrac2{x^2}\tan(\tfrac1x)\sec^2(\tfrac1x).
\end{aligned}\]`,
  '从最外层依次写到最内层。对数求导后先寻找可约去的公共因子。',
  R`令 \(u(x)=\ln(x+\sqrt{1+x^2})\)。不用常数函数判别定理，证明 \(u\) 是奇函数，并用本例公式核对导函数的奇偶性。`,
  R`因 \((\sqrt{1+x^2}-x)(\sqrt{1+x^2}+x)=1\)，取对数得 \(u(-x)=-u(x)\)。由本例 \(u'(x)=\frac1{\sqrt{1+x^2}}\)，是偶函数。`);
 add(11,'calculation','多个因子的对数求导',
  R`设 \(y=\frac{(x+5)^2(x-4)^{\frac13}}{(x+2)^5(x+4)^{\frac12}}\)，\(x>4\)。求 \(y'\)。`,
  R`所有因子在 \(x>4\) 都为正。取对数将多因子的乘除化为带系数的和，再乘回 \(y\)。

在 \(x>4\) 时，\(y>0\)，有
\[\begin{aligned}
\ln y&=2\ln(x+5)+\tfrac13\ln(x-4)\\
&\quad-5\ln(x+2)-\tfrac12\ln(x+4).
\end{aligned}\]
用链式法则求导后，乘以 \(y\)，得
\[\begin{aligned}
y'&=y\bigl(\tfrac2{x+5}+\tfrac1{3(x-4)}\\
&\hspace{2.5em}-\tfrac5{x+2}-\tfrac1{2(x+4)}\bigr),
\end{aligned}\]
其中 \(y\) 为题给的分式。`,
  R`在 \(x>4\) 时，\(y>0\)，有
\[\begin{aligned}
\ln y&=2\ln(x+5)+\tfrac13\ln(x-4)\\
&\quad-5\ln(x+2)-\tfrac12\ln(x+4).
\end{aligned}\]
用链式法则求导后，乘以 \(y\)，得
\[\begin{aligned}
y'&=y\bigl(\tfrac2{x+5}+\tfrac1{3(x-4)}\\
&\hspace{2.5em}-\tfrac5{x+2}-\tfrac1{2(x+4)}\bigr),
\end{aligned}\]
其中 \(y\) 为题给的分式。`,
  '对数把乘、除变成和、差。先检查各因子取对数是否合法。',
  R`对 \(x\ne0,1\) 令 \(F(x)=\frac{(x-1)^3}{x^2}\)。用 \(\ln|F|\) 求导并说明该导式是否可延用于 \(x=1\)。`,
  R`由 \(\ln|F|=3\ln|x-1|-2\ln|x|\)，在所给区间有 \(F'=F(\frac3{x-1}-\frac2x)=\frac{(x-1)^2(x+2)}{x^3}\)。按原有理式在 1 补定义成 0，则差商 \(\frac{(x-1)^2}{x^2}\to0\)，所以化简后的导式也给补定义后 \(x=1\) 的导数。`);
 add(12,'calculation','幂指函数求导',
  R`设 \(y=u(x)^{v(x)}\)，其中 \(u(x)>0\) 且 \(u,v\) 都可导，求导函数。`,
  R`指数和底数都参与求导。将实幂写为指数函数后，指数是两个可导因子的乘积。

由 \(u>0\) 及 \(u,v\) 可导，\(v\ln u\) 可导，且 \(y=e^{v\ln u}\)。先求
\[
(v\ln u)'=v'\ln u+v\tfrac{u'}u .
\]
再用链式法则得
\[
y'=u^v\left(v'\ln u+v\tfrac{u'}u\right).
\]`,
  R`由 \(u>0\) 及 \(u,v\) 可导，\(v\ln u\) 可导，且 \(y=e^{v\ln u}\)。先求
\[
(v\ln u)'=v'\ln u+v\tfrac{u'}u .
\]
再用链式法则得
\[
y'=u^v\left(v'\ln u+v\tfrac{u'}u\right).
\]`,
  '底数和指数都变时，写成指数复合，乘积的两个部分都要求导。',
  R`在 \(x>0\) 上求 \(F(x)=(1+x)^{\frac1x}\) 的导数，并在公式中指出分母是否可为零。`,
  R`\(\ln F=\frac{\ln(1+x)}x\)，故 \(F'=F\frac{\frac{x}{1+x}-\ln(1+x)}{x^2}\)。定义区间内 \(x^2>0\) 且真数 \(1+x>0\)。`);
})();
