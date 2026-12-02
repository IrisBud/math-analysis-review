(() => {
const R=String.raw;
const C='calculation', P='proof';
const writeParts = (parts, explain) => parts.map(([reason, proof], index) =>
  explain ? `（${index + 1}）${reason}\n${proof}` : `（${index + 1}）${proof}`
).join('\n\n');
const limitsExercise5 = [[
  R`分子与分母都趋于零，可以在求导后直接代值。`,
  R`分子、分母均趋于零，且 \(\cos x\) 在零点附近非零。故由洛必达法则，
\[\begin{aligned}
&\lim_{x\to0}\frac{e^x-1}{\sin x}\\
&=\lim_{x\to0}\frac{e^x}{\cos x}=1.
\end{aligned}\]`
], [
  R`求导时分母中的 \(3x\) 贡献因子 3，两个负号相消。`,
  R`在 \(x\to\frac\pi6\) 时是零比零型，且 \(-3\sin3x\) 在该点附近非零。由洛必达法则，
\[\begin{aligned}
&\lim_{x\to\frac\pi6}\frac{1-2\sin x}{\cos3x}\\
&=\lim_{x\to\frac\pi6}\frac{-2\cos x}{-3\sin3x}\\
&=\frac{\sqrt3}{3}.
\end{aligned}\]`
], [
  R`分子求导后含因子 \(x\)，可与正弦的基本极限配对。`,
  R`在零点附近 \(1+x>0\)。两项都趋于零，分母导数 \(-\sin x\) 在充分小的去心邻域内非零。由洛必达法则，
\[\begin{aligned}
&\lim_{x\to0}\frac{\ln(1+x)-x}{\cos x-1}\\
&=\lim_{x\to0}\frac{\frac1{1+x}-1}{-\sin x}\\
&=\lim_{x\to0}\frac{1}{1+x}\frac{x}{\sin x}=1 .
\end{aligned}\]`
], [
  R`求导后用 \(\sin^2x=(1-\cos x)(1+\cos x)\) 约去共同因子。`,
  R`分子、分母均趋于零，且 \(1-\cos x>0\) 在零点的充分小去心邻域内成立。由洛必达法则，
\[\begin{aligned}
&\lim_{x\to0}\frac{\tan x-x}{x-\sin x}
=\lim_{x\to0}\frac{\sec^2x-1}{1-\cos x}\\
&=\lim_{x\to0}\frac{1+\cos x}{\cos^2 x}=2 .
\end{aligned}\]`
], [
  R`正切和正割都有同一个分母 \(\cos x\)，先化去它即可同时处理两侧。`,
  R`在 \(\frac\pi2\) 的充分小去心邻域内，\(\cos x\ne0\)，且 \(1+5\cos x\to1\)。于是
\[\begin{aligned}
&\frac{\tan x-6}{\sec x+5}\\
&=\frac{\sin x-6\cos x}{1+5\cos x}\\
&\longrightarrow 1\quad(x\to\tfrac\pi2).
\end{aligned}\]`
], [
  R`两个倒数分别发散，通分后留下指数函数减去其常数项和一次项。`,
  R`对充分小的 \(x\ne0\)，通分并分解为
\[\begin{aligned}
&\frac1x-\frac1{e^x-1}\\
&=\frac{e^x-1-x}{x^2}\frac{x}{e^x-1}.
\end{aligned}\]
后一因子趋于 1。前一因子为零比零型，分母导数 \(2x\ne0\)。由洛必达法则，
\[\begin{aligned}
&\lim_{x\to0}\frac{e^x-1-x}{x^2}\\
&=\lim_{x\to0}\frac{e^x-1}{2x}\\
&=\frac12 .
\end{aligned}\]
故原极限为 \(\frac12\)。`
], [
  R`取对数后把 \(\ln\tan x\) 拆开，利用 \(x\ln x\to0\)。`,
  R`对充分小的 \(x>0\)，令 \(y=(\tan x)^{\sin x}>0\)，则
\[\begin{aligned}
\ln y &=\sin x\ln\tan x\\
&=\frac{\sin x}{x}(x\ln x)\\
&\quad+\sin x\ln\!\left(\frac{\tan x}{x}\right).
\end{aligned}\]
这里 \(\frac{\sin x}{x}\to1,\ \frac{\tan x}{x}\to1\)，且
\[\begin{aligned}
&\lim_{x\to0^+}x\ln x\\
&=\lim_{x\to0^+}\frac{\ln x}{\frac1x}\\
&=\lim_{x\to0^+}(-x)=0
\end{aligned}\]
由洛必达法则得到，分母趋于 \(+\infty\)，导数 \(-x^{-2}\ne0\)。两项均趋于零，故 \(\ln y\to0\)，从而 \(y\to e^0=1\)。`
], [
  R`取对数后出现 \(\ln x\) 在 1 处的差商，注意 \(1-x\) 的符号。`,
  R`对 1 附近的 \(x>0,\ x\ne1\)，令 \(y=x^{\frac1{1-x}}\)。取对数并用 \(\ln x\) 在 1 处的导数，
\[\begin{aligned}
&\ln y=-\frac{\ln x-\ln 1}{x-1}\longrightarrow-1\\
&(x\to1).
\end{aligned}\]
故 \(y\to e^{-1}\)。`
], [
  R`将对数分子与 \(x^2\) 配对，还会剩下一个趋零的 \(x\)。`,
  R`当 \(x\ne0\) 时 \(1+x^2>0\)，令 \(y=(1+x^2)^{\frac1x}\)。由对数的基本极限，
\[\begin{aligned}
\ln y&=x\frac{\ln(1+x^2)}{x^2}\\
&\longrightarrow0\cdot1=0\quad(x\to0).
\end{aligned}\]
故 \(y\to1\)。`
], [
  R`提出 \(\frac{\sin x}{x}\) 后，只需求 \(x\ln x\) 的右极限。`,
  R`当 \(x\to0^+\) 时，\(\ln x\to-\infty,\ \frac1x\to+\infty\)，分母导数 \(-x^{-2}\ne0\)。由洛必达法则，
\[\begin{aligned}
&\lim_{x\to0^+}\frac{\ln x}{\frac1x}\\
&=\lim_{x\to0^+}(-x)=0.
\end{aligned}\]
于是
\[\begin{aligned}
&\lim_{x\to0^+}\sin x\ln x\\
&=\lim_{x\to0^+}\frac{\sin x}{x}\,(x\ln x)=0.
\end{aligned}\]`
], [
  R`通分后把平方差分解，主要计算 \(\sin x-x\) 与 \(x^3\) 的比。`,
  R`当 \(x\ne0\) 充分接近 0 时，\(\sin x\ne0\)，于是
\[\begin{aligned}
&\frac1{x^2}-\frac1{\sin^2x}\\
&=\frac{(\sin x-x)(\sin x+x)}{x^2\sin^2x}\\
&=\frac{\sin x-x}{x^3}\frac{\sin x+x}{x}
  \!\left(\!\frac{x}{\sin x}\!\right)^2 .
\end{aligned}\]
第一因子为零比零型，且 \(3x^2\ne0\)。用洛必达法则和半角公式，
\[\begin{aligned}
&\lim_{x\to0}\frac{\sin x-x}{x^3}
=\lim_{x\to0}\frac{\cos x-1}{3x^2}\\
&=-\frac16\lim_{x\to0}
  \left(\frac{\sin(\tfrac x2)}{\tfrac x2}\right)^2=-\frac16 .
\end{aligned}\]
其余两因子分别趋于 2、1，故原极限为 \(-\frac13\)。`
], [
  R`对数只提取首阶增量，\(\tan x-x\) 的三阶量级用本节的洛必达法则求出。`,
  R`当 \(x\ne0\) 充分接近 0 时，\(\frac{\tan x}{x}>0\)。令 \(u=\frac{\tan x}{x}-1\to0\)，并令 \(y=(1+u)^{\frac1{x^2}}\)。由对数的基本极限，
\[\begin{aligned}
&\ln y=\frac{\ln(1+u)}{u}\frac{\tan x-x}{x^3},\\
&\frac{\ln(1+u)}u\to1 .
\end{aligned}\]
首因子在 \(u=0\) 可连续补为 1。后一因子为零比零型，且 \(3x^2\ne0\)，由洛必达法则，
\[\begin{aligned}
&\lim_{x\to0}\frac{\tan x-x}{x^3}\\
&=\lim_{x\to0}\frac{\tan^2x}{3x^2}\\
&=\frac13 .
\end{aligned}\]
故 \(\ln y\to\frac13\)，原极限为 \(e^{\frac13}\)。`
]];
const limitsExercise7 = [[
  R`换到 \(t=0\) 后，分子和分母可分别用对数基本极限与半角公式处理。`,
  R`令 \(t=x-1\to0\)，则 \(1-\sin(\frac{\pi x}{2})=1-\cos(\frac{\pi t}{2})\)。在 0 附近 \(\cos t>0\)，且
\[\frac{\ln\cos t}{\cos t-1}\longrightarrow1 .\]
由 \(1-\cos z=2\sin^2(\tfrac z2)\) 与 \(\frac{\sin z}z\to1\)，得 \(1-\cos z\sim\frac{z^2}{2}\)。因此
\[\begin{aligned}
&\lim_{t\to0}\frac{\ln\cos t}{1-\cos(\frac{\pi t}{2})}\\
&=\lim_{t\to0}\frac{\cos t-1}{1-\cos(\frac{\pi t}{2})}\\
&=-\frac{4}{\pi^2}.
\end{aligned}\]`
], [
  R`用反正切余角关系取出一个 \(\frac1x\)，再比较对数和一次幂。`,
  R`对 \(x>0\)，\(\frac\pi2-\arctan x=\arctan(\frac1x)\)。令 \(t=\frac1x\to0^+\)，则
\[\begin{aligned}
&(\pi-2\arctan x)\ln x\\
&=2\frac{\arctan t}{t}\frac{\ln x}{x}.
\end{aligned}\]
因 \((\arctan)'(0)=1\)，第一商趋于 1。在 \(+\infty\) 处，\(\ln x\) 与 \(x\) 均趋于 \(+\infty\)，分母导数为 1。由洛必达法则，
\[\begin{aligned}
&\lim_{x\to+\infty}\frac{\ln x}{x}\\
&=\lim_{x\to+\infty}\frac1x=0.
\end{aligned}\]
故原极限为 0。`
], [
  R`对数把变化的指数拉到乘号外，再用正弦的基本极限。`,
  R`设 \(y=x^{\sin x}>0\)（\(x>0\)）。当 \(x\to0^+\) 时，\(\ln x\to-\infty,\ \frac1x\to+\infty\)，分母导数 \(-x^{-2}\ne0\)。由洛必达法则，
\[\begin{aligned}
&\lim_{x\to0^+}x\ln x\\
&=\lim_{x\to0^+}\frac{\ln x}{\frac1x}\\
&=\lim_{x\to0^+}(-x)=0.
\end{aligned}\]
于是
\[\ln y=\frac{\sin x}{x}\,(x\ln x)\longrightarrow0,\]
故 \(y\to1\)。`
], [
  R`把 \(\tan x\) 当成一个趋于 1 的变量，二倍角公式给出可约的因子 \(u-1\)。`,
  R`令 \(u=\tan x\)。当 \(x\to\frac\pi4\) 且 \(x\ne\frac\pi4\) 时，\(u>0,\ u\ne1,\ u\to1\)。设 \(y=(\tan x)^{\tan2x}\)，由二倍角公式，
\[\begin{aligned}
&\ln y
=\frac{2u\ln u}{1-u^2}\\
&=-\frac{2u}{1+u}\frac{\ln u-\ln1}{u-1}
\longrightarrow-1 .
\end{aligned}\]
故 \(y\to e^{-1}\)。`
], [
  R`先把真数中的幂化成对数外的因子，再通分。求导后分子中的常数项正好抵消。`,
  R`在零点附近 \(1+x>0\)。当 \(x\ne0\) 时，
\[\begin{aligned}
&\frac{\ln((1+x)^{1+x})}{x^2}-\frac1x\\
&=\frac{(1+x)\ln(1+x)-x}{x^2}.
\end{aligned}\]
这是零比零型，且 \(2x\ne0\)。由洛必达法则，
\[\begin{aligned}
&\lim_{x\to0}\frac{(1+x)\ln(1+x)-x}{x^2}\\
&=\lim_{x\to0}\frac{\ln(1+x)}{2x}\\
&=\frac12.
\end{aligned}\]`
], [
  R`通分后的分母可用正弦基本极限化为 \(x^2\)，而分子的导数含有 \(x\sin x\)。`,
  R`在充分小的去心邻域内有 \(\sin x\ne0\)，通分得
\[\begin{aligned}
&\cot x-\frac1x\\
&=\frac{x\cos x-\sin x}{x^2}\frac{x}{\sin x}.
\end{aligned}\]
后一因子趋于 1。前一因子为零比零型，分母导数 \(2x\ne0\)。由洛必达法则，
\[\begin{aligned}
&\lim_{x\to0}\frac{x\cos x-\sin x}{x^2}\\
&=\lim_{x\to0}\frac{-x\sin x}{2x}=0 .
\end{aligned}\]
故原极限为 0。`
], [
  R`先求指数与 1 的差的量级，再用指数的基本极限把这个量级转回原式。`,
  R`令 \(u=\frac{\ln(1+x)}x-1\to0\)，其中 \(0<|x|<\frac12\)。有
\[\frac ux=\frac{\ln(1+x)-x}{x^2}.\]
这是零比零型，分母导数 \(2x\ne0\)。由洛必达法则，
\[\begin{aligned}
&\lim_{x\to0}\frac ux\\
&=\lim_{x\to0}\frac{\frac1{1+x}-1}{2x}\\
&=\lim_{x\to0}\frac{-1}{2(1+x)}\\
&=-\frac12.
\end{aligned}\]
故充分靠近 0 时 \(u\ne0\)，且
\[\begin{aligned}
&\frac{(1+x)^{\frac1x}-e}{x}\\
&=e\,\frac{e^u-1}{u}\frac ux\\
&\longrightarrow-\frac e2 .
\end{aligned}\]`
], [
  R`余角关系把底数变成 \(\arctan(\frac1x)\)，取对数后把趋零的因素 \(\frac1x\) 单独提出。`,
  R`对 \(x>1\)，令 \(t=\frac1x\)，则底数为 \(\arctan t>0\)。设原幂为 \(y\)。由反正切在零点的导数，
\[\begin{aligned}
&\frac{\arctan t}{t}\longrightarrow1\\
&(t\to0^+).
\end{aligned}\]
所以
\[\begin{aligned}
&\ln y
=\frac{\ln t+\ln(\frac{\arctan t}{t})}{\ln x}\\
&=-1+\frac{\ln(\frac{\arctan t}{t})}{\ln x}
\longrightarrow-1 .
\end{aligned}\]
故 \(y\to e^{-1}\)。`
]];
window.addChapterSixQuestions('2','example',[
[123,0,P,'选对数作为柯西的辅助函数',R`若 \(0<a<b\)，\(f\) 闭段连续且内部可导，证某 \(\xi\in(a,b)\) 使 \(f(b)-f(a)=\xi f'(\xi)\ln\frac ba\)。`,R`取 \(g=\ln x\)，连续、内部可导且 \(g'=\frac1x>0\)。柯西公式给 \(\frac{f(b)-f(a)}{\ln b-\ln a}=\xi f'(\xi)\)，乘回分母即得。`,'用柯西定理，配函数 ln x。','乘在导数前的 x 提示配对函数的导数为其倒数。',R`若改求 \(f(b)-f(a)=(e^b-e^a)e^{-\xi}f'(\xi)\)，应怎么配函数？`,R`取 \(g=e^x\)，导数非零且 \(g(b)\ne g(a)\)，直接使用柯西。`],
[123,0,P,'柯西定理给一致连续的估计',R`若 \(f\) 在 \((0,1]\) 可导且 \(\lim_{x\to0^+}\sqrt x f'(x)=A\)，证明 \(f\) 一致连续。`,R`取 \(0<d<1\) 使 \(|\sqrt t f'(t)|\le M\) 于 \((0,d]\)。对 \(x,y\in(0,d]\) 的闭段使用柯西，配 \(g(t)=\sqrt t\)，得 \(|f(x)-f(y)|\le2M|\sqrt x-\sqrt y|\le2M\sqrt{|x-y|}\)。而 \(f\) 在 \([d,1]\) 连续而一致连续。两段交界为 \(d\)，跨段近点的增量经 \(d\) 分成两段，各用半个误差，即得全段一致连续。`,'分别控制 (0,d] 与 [d,1]，跨段用共同点 d 和三角不等式。','配根号使导数比有界。',R`若 \(0<r<1\)，且 \(x^{1-r}f'(x)\) 在近 \(0^+\) 处有界，怎样选择辅助函数？`,R`选 \(g=x^r\)，导数比为 \(\frac1r x^{1-r}f'(x)\)。得到固定倍数的幂函数增量界；幂函数连续延拓到 0 后一致连续，再与远段拼接。`],
[124,0,C,'零比零先验证形式',R`求 \(\lim_{x\to\pi}\frac{1+\cos x}{\tan^2x}\)。`,R`两项都趋零，充分小的去心邻域内分母导数 \(2\tan x\sec^2x\ne0\)。洛必达后约去 \(\sin x\) 得 \(-\frac12\cos^3x\to\frac12\)。`,R`洛必达得 \(-\frac12\cos^3x\to\frac12\)。`,'约因子前确认去心邻域中它不为零。',R`求 \(\lim_{x\to\pi}\frac{1+\cos x}{(x-\pi)^2}\)。`,R`首次洛必达得到 \(\frac{-\sin x}{2(x-\pi)}\)，令 \(t=x-\pi\)，用正弦基本极限得 \(\frac12\)。`],
[124,0,C,'等价替换与连续两次洛必达',R`求 \(\lim_{x\to0}\frac{e^x-(1+2x)^{\frac12}}{\ln(1+x^2)}\)。`,R`真数和根式在近点有定义，\(\ln(1+x^2)\sim x^2\)。对与 \(x^2\) 的商洛必达一次，得 \(\frac{e^x-(1+2x)^{-\frac12}}{2x}\)，仍是零比零。再求导所得极限为 \(\frac{1+1}{2}=1\)。`,'分母换成 x²，分子及其一阶导在零点均为零，连续求两次导得 1。','每次洛必达重新检查是否仍为不定式。',R`求 \(\lim_{x\to0}\frac{e^{2x}-\sqrt{1+4x}}{x^2}\)。`,R`分子的值和一阶导在 0 同为零，二阶导在 0 为 \(4+4=8\)，所以连续两次洛必达得 4。`],
[125,0,C,'根式换元后使用洛必达',R`求 \(\lim_{x\to0^+}\frac{\sqrt x}{1-e^{\sqrt x}}\)。`,R`设 \(t=\sqrt x\to0^+\)，成为 \(\frac{t}{1-e^t}\)。洛必达得 \(-e^{-t}\to-1\)。`,R`令 \(t=\sqrt x\) 后洛必达，结果 \(-1\)。`,'先用同一个根式自变量。',R`求 \(\lim_{x\to0^+}\frac{e^{\sqrt x}-1}{\ln(1+\sqrt x)}\)。`,R`令 \(t=\sqrt x\)，洛必达后为 \(e^t(1+t)\to1\)。`],
[126,0,C,'对数与幂的增长比较',R`求 \(\lim_{x\to+\infty}\frac{\ln x}x\)。`,R`分母趋于正无穷且导数恒为 1，导数商为 \(\frac1x\to0\)，故原极限为 0。`,R`洛必达后为 \(\lim\frac1x=0\)。`,'分母趋无穷可用本节定理 6.8。',R`给定 \(p>0\)，求 \(\lim_{x\to+\infty}\frac{\ln x}{x^p}\)。`,R`导数商为 \(\frac1{p x^p}\to0\)，分母导数正，故极限为 0。`],
[126,0,C,'指数与多项式增长比较',R`求 \(\lim_{x\to+\infty}\frac{e^x}{x^3}\)。`,R`先算正的倒数 \(\frac{x^3}{e^x}\)。分母及其各阶导数均为 \(e^x\) 且趋于无穷，前两次所得分子仍趋无穷。三次洛必达将分子降到 6，故倒数趋于零，原式趋于正无穷。`,'先取倒数，再让分子多项式逐次降阶。','若先把多项式放在分母，分母求导至常数时不能继续使用无穷分母情形。',R`证明 \(x^4e^{-2x}\to0\)（\(x\to+\infty\)）。`,R`改写为 \(\frac{x^4}{e^{2x}}\)，四次求导后的商为 \(\frac{24}{16e^{2x}}\to0\)，由洛必达逐次回推。`],
[126,0,P,'分母趋无穷时构造指数权',R`若 \(f\) 在 \([0,+\infty)\) 可导，且 \(f+f'\to A\)，证明 \(f\to A\)。`,R`写成 \(f=\frac{e^xf}{e^x}\)。分母趋无穷且导数非零，导数商为 \(f+f'\to A\)。本节定理 6.8 不要求分子也趋无穷。`,'分子、分母乘指数后使用定理 6.8，导数商恰等于已知量。','从 f′+f 还原乘积导数。',R`若 \(c>0\) 且 \(f'+cf\to L\)，求 \(f\) 的极限。`,R`改乘 \(e^{cx}\)，分母导数为 \(ce^{cx}\)，导数商趋于 \(\frac Lc\)，因此 \(f\to\frac Lc\)。`],
[127,0,C,'零与无穷的乘积转商',R`求 \(\lim_{x\to0^+}x\ln x\)。`,R`改为 \(\frac{\ln x}{\frac1x}\)，分母导数为 \(-\frac1{x^2}\)，导数商为 \(-x\to0\)。`,'把 x 移为分母的倒数再用洛必达。','先将乘积改成商。',R`求 \(\lim_{x\to0^+}\sqrt x\ln x\)。`,R`置 \(t=\sqrt x\)，得 \(2t\ln t\to0\)。`],
[127,0,C,'变指数幂先取对数',R`求 \(\lim_{x\to0}(\cos x)^{\frac1{x^2}}\)。`,R`底数近零点为正，取对数得 \(\frac{\ln\cos x}{x^2}\)。零比零洛必达化为 \(-\frac{\tan x}{2x}\to-\frac12\)，回到幂得 \(e^{-\frac12}\)。`,R`对数极限为 \(-\frac12\)，故幂的极限为 \(e^{-\frac12}\)。`,'取对数前先检查底数的符号。',R`求 \(\lim_{x\to0}\left(\frac{1+\cos x}{2}\right)^{\frac1{x^2}}\)。`,R`取对数后利用 \(\ln(1+u)\sim u\) 与 \(\frac{1-\cos x}{x^2}\to\frac12\)，得到对数极限 \(-\frac14\)，故得 \(e^{-\frac14}\)。`],
[127,0,C,'趋零底数的变指数幂',R`对实常数 \(k\)，求 \(\lim_{x\to0^+}(\sin x)^{\frac{k}{1+\ln x}}\)。`,R`近零右侧底数为正且指数有定义。\(k=0\) 时为 1；其他情形取对数，洛必达化成 \(kx\cot x\to k\)，故极限为 \(e^k\)。`,R`对数比的导数商是 \(kx\cot x\to k\)，故得 \(e^k\)。`,'注意右极限及对数分母附近非零。',R`求 \(\lim_{x\to0^+}(1-\cos x)^{\frac1{\ln x}}\)。`,R`\(1-\cos x\sim\frac12x^2\)，对数除以 \(\ln x\) 得 2，故极限为 \(e^2\)。`],
[127,0,C,'趋无穷底数的变指数幂',R`求 \(\lim_{x\to+\infty}(x+\sqrt{1+x^2})^{\frac1{\ln x}}\)。`,R`取对数得 \(\frac{\ln(x+\sqrt{1+x^2})}{\ln x}\)。洛必达的导数商为 \(\frac{x}{\sqrt{1+x^2}}\to1\)，所以原极限为 \(e\)。亦可提出 \(x\) 后分离有界对数项。`,'对数商趋 1，再指数化。','对数导数化简后恰能约去真数。',R`对固定 \(p>0\)，求 \(\lim_{x\to+\infty}(x^p+\sqrt{1+x^{2p}})^{\frac1{\ln x}}\)。`,R`底数为 \(x^p(1+\sqrt{1+x^{-2p}})\)。取对数除以 \(\ln x\) 得 \(p\) 加一个趋零项，故为 \(e^p\)。`],
[128,0,C,'无穷差先通分',R`求 \(\lim_{x\to1}(\frac1{x-1}-\frac1{\ln x})\)。`,R`通分为 \(\frac{\ln x-x+1}{(x-1)\ln x}\)。洛必达并同乘 \(x\) 得 \(\frac{1-x}{x\ln x+x-1}\)，再求导得 \(-\frac1{\ln x+2}\to-\frac12\)。两次分母导数在任一充分小的去心侧均非零，第二次分母导数趋于 2，亦说明第一次去心非零。`,R`通分后两次洛必达，最后 \(-\frac1{\ln x+2}\to-\frac12\)。`,'逐项发散，须先通分控制抵消。',R`求 \(\lim_{x\to0}(\frac1{\sin x}-\frac1{\tan x})\)。`,R`通分后直接合为 \(\frac{1-\cos x}{\sin x}\)，由半角或等价无穷小知趋于 0。`],
[128,2,'mixed','导数定义与洛必达的前提',R`\(f(0)=0\)，非零时 \(f(x)=\frac{g(x)}x\)，且 \(g(0)=g'(0)=0,\ g''(0)=3\)。求 \(f'(0)\)。附问：（1）解答中 \(g(0)=0\) 用在何处？（2）直接两次用洛必达分析这个差商，错在何处？`,R`差商为 \(\frac{g(x)}{x^2}\)，由 \(g\) 连续且 \(g(0)=0\) 为零比零。一次洛必达的导数商 \(\frac{g'(x)}{2x}\) 由 \(g'(0)=0\) 与二阶导定义趋 \(\frac32\)。第二次洛必达没有必要，题设只给 \(g''(0)\)，并未保证去心邻域有二阶导或二阶导趋于它。`,R`差商 \(\frac{g(x)}{x^2}\) 因 \(g(0)=0\) 为零比零。一次洛必达后 \(\frac{g'(x)}{2x}\to\frac12g''(0)=\frac32\)。题设只给点上的二阶导，不能保证第二次洛必达的条件。`,'存在点上导数和邻域内导数连续是两回事。',R`若只改成 \(g(0)=1\)，保留 \(g'(0)=0\)，上述 \(f\) 在零点能否可导？`,R`此时 \(g(x)\to1\)，差商 \(\frac{g(x)}{x^2}\to+\infty\)，故无有限导数。`],
[128,0,C,'数列题先延伸为函数',R`求 \(\lim_{n\to\infty}(1+\frac1n+\frac1{n^2})^n\)。`,R`取对数，令 \(u_n=\frac1n+\frac1{n^2}\)，则 \(n\ln(1+u_n)=nu_n\frac{\ln(1+u_n)}{u_n}\to1\)，所以极限 \(e\)。若使用洛必达，须先把 \(n\) 换成趋于正无穷的实变量，然后限制回整数。`,'对数后用基本极限，结果 e。','数列下标不能直接求导。',R`求 \(\lim_{n\to\infty}(1+\frac2n-\frac1{n^2})^n\)。`,R`底数最终正，令 \(u_n=\frac2n-\frac1{n^2}\)，则 \(nu_n\to2\)，故第二重要极限给 \(e^2\)。`]
]);
window.addChapterSixQuestions('2','exercise',[
[129,0,'judgement','区分柯西定理等式和商式',R`对 \(f=x^2,\ g=x^3\) 在 \([-1,1]\) 上，能否用柯西中值定理得到相应的商式？`,R`不能。两导数在 0 同时为零，违反教材商式条件。实际商的左端为 0，而任意 \(\xi\ne0\) 的导数商为 \(\frac{2}{3\xi}\ne0\)。交叉相乘的无除法结论仍成立，它在 \(\xi=0\) 给出 \(0=0\)。`,'','区分定理的版本和真正写出分式的条件。',R`判断：若 \(f,g\) 闭段连续、内部可导，则即便导数可能同为 0，仍总有点使 \((g(b)-g(a))f'=(f(b)-f(a))g'\)。`,R`正确。以两端增量作常系数，令 \(H=(g(b)-g(a))f-(f(b)-f(a))g\)，两端差为 0，罗尔给 \(H'=0\)。`,'205'],
[129,0,P,'无需除法的柯西等式',R`若 \(f\) 闭段连续、内部可导，证明某 \(\xi\in(a,b)\) 满足 \(2\xi[f(b)-f(a)]=(b^2-a^2)f'(\xi)\)。`,R`把等式两边的端点增量记作 \(A=f(b)-f(a)\)、\(B=b^2-a^2\)。所求等式等价于 \(Bf'(\xi)-2A\xi=0\)，于是取
\[\begin{aligned}
H(x)&=B[f(x)-f(a)]\\
&\quad-A(x^2-a^2).
\end{aligned}\]
由题设与多项式的可导性，\(H\) 在 \([a,b]\) 连续、在 \((a,b)\) 可导，并且
\[\begin{aligned}
&H(a)=0,\\
&H(b)=BA-AB=0.
\end{aligned}\]
由罗尔定理，存在 \(\xi\in(a,b)\) 满足
\[0=H'(\xi)=Bf'(\xi)-2A\xi.\]
代回 \(A,B\) 即得所求等式。若 \(B=0\)，由于 \(a<b\)，此时 \(a=-b\) 且 \(0\in(a,b)\)，取 \(\xi=0\) 即可。`,R`令 \(A=f(b)-f(a)\)、\(B=b^2-a^2\)，并设
\[\begin{aligned}
H(x)&=B[f(x)-f(a)]\\
&\quad-A(x^2-a^2).
\end{aligned}\]
则 \(H\) 在 \([a,b]\) 连续、在 \((a,b)\) 可导，且 \(H(a)=0,\ H(b)=BA-AB=0\)。由罗尔定理，存在 \(\xi\in(a,b)\)，使
\[\begin{aligned}
&0=Bf'(\xi)-2A\xi,\\
&2\xi[f(b)-f(a)]\\
&\quad=(b^2-a^2)f'(\xi).
\end{aligned}\]
当 \(b^2=a^2\) 时，也可直接取 \(\xi=0\in(a,b)\)。`,'看到交叉乘积时先把它写成某个辅助函数的导数，再验证端点等值。',R`若把 \(x^2\) 换成 \(\cos x\)，写出始终有效的等式。`,R`令 \(A=f(b)-f(a)\)，\(B=\cos b-\cos a\)，取 \(H(x)=B[f(x)-f(a)]-A(\cos x-\cos a)\)。\(H\) 在闭区间连续、开区间可导，且 \(H(a)=H(b)=0\)。罗尔定理给出某 \(\xi\in(a,b)\)，使 \(0=H'(\xi)=Bf'(\xi)+A\sin\xi\)。所以
\[(\cos b-\cos a)f'(\xi)=-[f(b)-f(a)]\sin\xi.\]`,'205'],
[129,0,P,'二阶对称差商极限',R`若 \(f\) 在 \(a\) 处具有连续的二阶导，证明 \(\lim_{h\to0}\frac{f(a+h)+f(a-h)-2f(a)}{h^2}=f''(a)\)。`,R`分子与分母在 \(h=0\) 都为零；可洛必达为 \(\frac{f'(a+h)-f'(a-h)}{2h}\)。拆成 \(f'\) 的左右差商平均，二者均趋于 \(f''(a)\)。只用 \(f''(a)\) 存在及所需去心导数，不必直接求第二次洛必达。`,'一次洛必达后，拆成两个普通差商取平均。','先消掉一阶项，极限才能识别成二阶导数。',R`设 \(f\) 二阶可导，求 \(\lim_{h\to0}\frac{f(a+2h)-2f(a+h)+f(a)}{h^2}\)。`,R`洛必达得 \(\frac{f'(a+2h)-f'(a+h)}h\)，加减 \(f'(a)\) 后两项分别趋于 \(2f''(a)\) 和 \(-f''(a)\)，故极限为 \(f''(a)\)。`,'205'],
[129,0,P,'三角增量的导数比',R`若 \(0<\alpha<\beta<\frac\pi2\)，证明存在 \(\theta\in(\alpha,\beta)\) 使 \(\frac{\sin\alpha-\sin\beta}{\cos\beta-\cos\alpha}=\cot\theta\)。`,R`对 \(\sin,\cos\) 用柯西，\(-\sin x\) 在闭段非零，且余弦端点值不等。将柯西等式左侧分子换序后，右侧负号消掉，得到 \(\cot\theta\)。也可用和差化积直接取两角中点。`,'对正弦、余弦用柯西，注意分子倒序带来的负号。','先按同序端点再处理负号。',R`用和差化积指出本题中值点能否取 \(\frac{\alpha+\beta}{2}\)。`,R`分子分母各提出 \(-2\sin(\frac{\beta-\alpha}2)\)，约去后就是中点的余切，所以能。`,'205'],
[129,12,C,'十二种不定式变形',R`求极限：
(1) \(x\to0,\ \frac{e^x-1}{\sin x}\)；(2) \(x\to\frac\pi6,\ \frac{1-2\sin x}{\cos3x}\)；(3) \(x\to0,\ \frac{\ln(1+x)-x}{\cos x-1}\)；(4) \(x\to0,\ \frac{\tan x-x}{x-\sin x}\)；(5) \(x\to\frac\pi2,\ \frac{\tan x-6}{\sec x+5}\)；(6) \(x\to0,\ \frac1x-\frac1{e^x-1}\)。
(7) \(x\to0^+,\ (\tan x)^{\sin x}\)；(8) \(x\to1,\ x^{\frac1{1-x}}\)；(9) \(x\to0,\ (1+x^2)^{\frac1x}\)；(10) \(x\to0^+,\ \sin x\ln x\)；(11) \(x\to0,\ \frac1{x^2}-\frac1{\sin^2x}\)；(12) \(x\to0,\ (\frac{\tan x}x)^{\frac1{x^2}}\)。`,writeParts(limitsExercise5, true),writeParts(limitsExercise5, false),'第 (5) 问先三角化简；第 (11)(12) 问关键是三阶小量。',R`求 \(\lim_{x\to0}\left(\frac{\sin x}x\right)^{\frac1{x^2}}\)。`,R`对数与 \(\frac{\sin x-x}{x^3}\) 同极限。一次洛必达给 \(\frac{\cos x-1}{3x^2}\to-\frac16\)，故得 \(e^{-\frac16}\)。`,'206–207'],
[129,0,P,'同一个参数的对称二阶导',R`若 \(f\) 在 \(a\) 的邻域二阶可导，证充分小的 \(h\ne0\) 存在 \(0<\theta<1\)，使 \(\frac{f(a+h)+f(a-h)-2f(a)}{h^2}=\frac{f''(a+\theta h)+f''(a-\theta h)}2\)。`,R`不妨 \(h>0\)（左、右关于 \(h\) 偶对称）。设 \(F(t)=f(a+t)+f(a-t)-2f(a)\)，\(F(0)=F'(0)=0\)。对 \(F,t^2\) 在 \([0,h]\) 用柯西得比值 \(\frac{F'(u)}{2u}\)，\(0<u<h\)。在 \([0,u]\) 对 \(F'\) 用拉格朗日，得到 \(\frac{F''(v)}2\)，\(0<v<u\)。取 \(\theta=\frac vh\)，展开 \(F''\) 即得。`,'柯西先把 F(h) 除以 h²改成 F′(u) 除以 2u，再对 F′ 用拉格朗日得到同一个 v。','同时出现的正负参数是对称函数的一个中值点。',R`设 \(f\) 在 \(a\) 的邻域二阶可导，且只知去心邻域上 \(|f''|\le M\)。对称差商有什么界？`,R`在上述可应用定理的二阶可导邻域，所得两项的绝对值均不超过 \(M\)，故对称差商绝对值不超过 \(M\)。`,'207'],
[130,8,C,'复合、变指数与误差商',R`求极限：
(1) \(x\to1,\ \frac{\ln\cos(x-1)}{1-\sin(\frac{\pi x}{2})}\)；(2) \(x\to+\infty,\ (\pi-2\arctan x)\ln x\)；(3) \(x\to0^+,\ x^{\sin x}\)；(4) \(x\to\frac\pi4,\ (\tan x)^{\tan2x}\)。
(5) \(x\to0,\ \frac{\ln((1+x)^{1+x})}{x^2}-\frac1x\)；(6) \(x\to0,\ \cot x-\frac1x\)；(7) \(x\to0,\ \frac{(1+x)^{\frac1x}-e}{x}\)；(8) \(x\to+\infty,\ (\frac\pi2-\arctan x)^{\frac1{\ln x}}\)。`,writeParts(limitsExercise7, true),writeParts(limitsExercise7, false),'第 (5) 问的指数在对数符号内；第 (7) 问先提取指数增量。',R`求 \(\lim_{x\to0}\frac{(1+2x)^{\frac1x}-e^2}{x}\)。`,R`令 \(u=\frac{\ln(1+2x)}x-2\to0\)。一次洛必达给 \(\frac ux\to-2\)，故利用 \(\frac{e^u-1}{u}\to1\)，结果为 \(-2e^2\)。`,'207–208'],
[130,0,P,'导数给指数的量级',R`若 \(f(0)=0,\ f'\) 在原点某邻域连续且 \(f'(0)\ne0\)，证 \(\lim_{x\to0^+}x^{f(x)}=1\)。`,R`对数为 \(f(x)\ln x=\frac{f(x)-f(0)}x\,x\ln x\to f'(0)\cdot0=0\)。只用在原点可导即可。`,'对数拆成一个差商乘达到零的 x ln x。','底数 x 为正才在实数内取对数。',R`若 \(f(x)\ln x\to c\)，求 \(x^{f(x)}\) 的右极限。`,R`指数函数连续，极限为 \(e^c\)，不要求 \(f'\) 存在。`,'209'],
[130,0,P,'用倒数换元得到无穷处洛必达',R`证明 \(x\to+\infty\) 时零比零型的洛必达法则。`,R`取 \(t=\frac1x\to0^+\)，令 \(F(t)=f(\frac1t),G(t)=g(\frac1t)\)。有 \(F,G\to0\)，且 \(G'\ne0\)，两导数同乘 \(-\frac1{t^2}\)，商为 \(\frac{f'(\frac1t)}{g'(\frac1t)}\) 并趋于题设极限。使用有限点右侧的洛必达再换回。`,'倒数换元保留零比零形式，两条链式因子约去，套用 0 右侧版本。','检验变换的单侧方向。',R`若趋近方向改为负无穷，该怎样换元？`,R`同取 \(t=\frac1x\)，此时 \(t\to0^-\)；使用有限点左极限版本，链式因子仍约去。`,'209'],
[130,0,P,'无穷端加闭段控制有界性',R`证明 \(x^3e^{-x^2}\) 在实轴有界。`,R`正无穷端改成 \(\frac{x^3}{e^{x^2}}\)，令 \(t=x^2\)，连续两次洛必达得 \(\frac{t^{\frac32}}{e^t}\to0\)。负无穷端用奇性也趋 0。有限的剩余闭段上由连续性有界。`,'两端趋零，中间闭段连续有界。','控制无穷端之后还要检查剩下的整个闭区间。',R`证明 \(x^{2m}e^{-x^2}\) 有界，其中 \(m\) 为非负整数。`,R`以 \(t=x^2\ge0\) 化为 \(t^m e^{-t}\)，无穷端由反复洛必达趋零，闭段连续。`,'209'],
[130,0,P,'光滑平坦函数的各阶导数',R`令 \(f(0)=0,\ f(x)=e^{-\frac1{x^2}}\)（\(x\ne0\)）。证任意正整数 \(n\) 都有 \(f^{(n)}(0)=0\)。`,R`对 \(x\ne0\) 可归纳 \(f^{(k)}=P_k(\frac1x)e^{-\frac1{x^2}}\)，其中 \(P_0=1\)。置 \(u=\frac1x\) 后递推 \(P_{k+1}=-u^2P'_k+2u^3P_k\)，为多项式。由指数压过任意幂，\(\frac{P_k(\frac1x)e^{-\frac1{x^2}}}{x}\to0\)（令 \(t=\frac1{x^2}\)）。若第 \(k\) 阶在 0 为零，差商极限即给下一阶为零。`,'非零处归纳“多项式乘指数”，每次在零点用差商，指数衰减压过多项式。','证明所有阶需要同时维护零点差商和非零处表达式。',R`令 \(F(0)=0,\ F(x)=e^{-\frac1{x^4}}\)（\(x\ne0\)），证 \(F'(0)=F''(0)=0\)。`,R`非零处 \(F'=4x^{-5}F\)。两个零点差商分别为 \(x^{-1}F\) 和 \(4x^{-6}F\)，令 \(t=x^{-4}\) 后都由指数压过幂得零。`,'194（资料列在 §5.4 习题 11）']
]);
})();
