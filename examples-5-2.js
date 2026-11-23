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
     verification:'题面和首轮计算已核对，仍待独立复核。'};
 }
 add(1,'calculation','导数的线性法则',
  R`设 \(f(x)=x^3+5x^2-9x+\pi\)，求 \(f'(x)\)。`,
  R`将加减与常数倍逐项分开。由 \((x^k)'=kx^{k-1}\) 与常数导数为零，得 \(f'(x)=3x^2+10x-9\)。`,
  R`逐项求导得 \(f'(x)=3x^2+10x-9\)。`,
  '先展开线性组合，常数项的导数为零。',
  R`若 \(P(x)=x^4+ax^2+bx+c\) 在 \(x=1,-1\) 的导数都为零，求 \(a,b\)，并判断能否唯一确定 \(c\)。`,
  R`由 \(P'(x)=4x^3+2ax+b\) 得方程 \(4+2a+b=0,-4-2a+b=0\)。解得 \(a=-2,b=0\)。常数 \(c\) 不进入导数，任意取值。`);
 add(2,'calculation','乘积法则与点值简化',
  R`设 \(y=\cos x\ln x\)，求 \(\left.y'\right|_{x=\pi}\)。`,
  R`在 \(x>0\)，乘积法则给 \(y'=-\sin x\ln x+\frac{\cos x}x\)。代入 \(x=\pi\)，第一项为 0，第二项为 \(-\frac1\pi\)。`,
  R`\(y'=-\sin x\ln x+\frac{\cos x}x\)，故 \(y'(\pi)=-\frac1\pi\)。`,
  '分别让每个因子求导，另一个因子保持不变。',
  R`设 \(u,v\) 在 \(a\) 可导且 \(u(a)=v(a)=0\)。求 \((uv)'(a)\)，并求 \(\lim_{x\to a}\frac{u(x)v(x)}{(x-a)^2}\)。`,
  R`由乘积法则，第一个所求为 0。对去心点把第二式拆成两个差商之积，分别趋于 \(u'(a)\) 和 \(v'(a)\)，故其极限为 \(u'(a)v'(a)\)。`);
 add(3,'proof','负整数幂与倒数法则',
  R`证明 \((x^{-n})'=-nx^{-n-1}\)，其中 \(n\) 为正整数。`,
  R`在 \(x\ne0\) 时，\(x^{-n}=\frac1{x^n}\)，按倒数求导得 \(-\frac{nx^{n-1}}{(x^n)^2}=-nx^{-n-1}\)。原函数在 0 无定义。`,
  R`\(x\ne0\) 时，\((x^{-n})'=(\frac1{x^n})'=-\frac{nx^{n-1}}{x^{2n}}=-nx^{-n-1}\)。`,
  '负整数次幂是正整数幂的倒数，先把定义域写出来。',
  R`给定正整数 \(n\)，求 \(F(x)=x^{-n}+x^n\) 在所有非零实数中的稳定点。`,
  R`\(F'(x)=-nx^{-n-1}+nx^{n-1}=nx^{-n-1}(x^{2n}-1)\)。前因子非零，故零点恰为 \(x=\pm1\)。`);
 add(4,'proof','正切、余切与商法则',
  R`证明 \((\tan x)'=\sec^2x\)，\((\cot x)'=-\csc^2x\)。`,
  R`在 \(\cos x\ne0\) 时，对 \(\frac{\sin x}{\cos x}\) 用商法则得 \(\frac{\cos^2x+\sin^2x}{\cos^2x}=\sec^2x\)。在 \(\sin x\ne0\) 时，对 \(\frac{\cos x}{\sin x}\) 用商法则得 \(-\frac{\sin^2x+\cos^2x}{\sin^2x}=-\csc^2x\)。`,
  R`按商法则，两个分子分别化成 1、\(-1\)，分母分别为 \(\cos^2x,\sin^2x\)，即得两个公式。`,
  '商法则分子先写分子导数乘分母，再减去反过来的乘积。',
  R`求出 \((0,\frac\pi2)\) 内 \(\tan x+\cot x\) 的稳定点。`,
  R`导数为 \(\sec^2x-\csc^2x\)。等于 0 意味着正的 \(\sin x,\cos x\) 相等，故该区间唯一解是 \(x=\frac\pi4\)。`);
 add(5,'proof','正割、余割与倒数法则',
  R`证明 \((\sec x)'=\sec x\tan x\)，\((\csc x)'=-\csc x\cot x\)。`,
  R`当 \(\cos x\ne0\)，有 \((\frac1{\cos x})'=\frac{\sin x}{\cos^2x}=\sec x\tan x\)。当 \(\sin x\ne0\)，有 \((\frac1{\sin x})'=-\frac{\cos x}{\sin^2x}=-\csc x\cot x\)。`,
  R`分别对余弦和正弦的倒数用倒数法则，再按定义写成正割、正切和余割、余切。`,
  '先对原分母求导。正割和余割的负号来源不同。',
  R`在 \(\cos x\ne0\) 时，化简 \(\frac{1}{\sec x+\tan x}\)，再求导。`,
  R`\((\sec x+\tan x)(\sec x-\tan x)=1\)，所以原式恒等于 \(\sec x-\tan x\)。导数是 \(\sec x\tan x-\sec^2x\)。教材中的定义域保证整个化简合法。`);
 add(6,'proof','指数与反三角函数的反函数求导',
  R`证明（1）\((a^x)'=a^x\ln a\)（\(a>0,a\ne1\)），特别 \((e^x)'=e^x\)；（2）\((\arcsin x)'=\frac1{\sqrt{1-x^2}}\)，\((\arccos x)'=-\frac1{\sqrt{1-x^2}}\)；（3）\((\arctan x)'=\frac1{1+x^2}\)，\((\operatorname{arccot} x)'=-\frac1{1+x^2}\)。`,
  R`（1）\(a^x\) 是 \(\log_a y\) 的反函数。后者在 \(y=a^x\) 的导数为 \(\frac1{a^x\ln a}\ne0\)，取倒数得公式，再取 \(a=e\)。

（2）对 \(|x|<1\)，正弦主值区间内 \(y=\arcsin x\) 有 \(\cos y=\sqrt{1-x^2}>0\)，故反函数导数为 \(\frac1{\cos y}\)。余弦主值区间 \(0<y<\pi\) 有 \(-\sin y=-\sqrt{1-x^2}\)，取倒数即得。端点的原函数有值，公式只在开区间使用。

（3）对正切、余切的主值区间用反函数求导。原函数的导数分别为 \(1+\tan^2y\)、\(-(1+\cot^2y)\)，将 \(\tan y=x\) 或 \(\cot y=x\) 代入并取倒数。`,
  R`对 \(\log_a,\sin,\cos,\tan,\cot\) 在相应单调分支求导并取倒数。分别得 \(a^x\ln a,\frac1{\sqrt{1-x^2}},-\frac1{\sqrt{1-x^2}},\frac1{1+x^2},-\frac1{1+x^2}\)，反正弦、反余弦取 \(|x|<1\)。`,
  '先选严格单调的主值区间，再在反函数所对应的原像点取导数倒数。',
  R`设 \(g\) 是 \(F(t)=t+t^3\) 的反函数。求 \(g(2)\) 和 \(g'(2)\)，并说明为什么导数公式可用。`,
  R`\(F\) 在实轴严格递增，连续且两端极限分别为正负无穷，所以反函数存在。\(F(1)=2\)，故 \(g(2)=1\)。\(F'(1)=4\ne0\)，反函数求导得 \(g'(2)=\frac14\)。`);
 add(7,'calculation','链式法则的内层因子',
  R`设 \(y=\sin(x^2)\)，求 \(y'\)。`,
  R`令 \(u=x^2\)，则 \(y=\sin u\)，链式法则给 \(y'=\cos u\cdot2x=2x\cos(x^2)\)。`,
  R`\(y'=2x\cos(x^2)\)。`,
  '外层导数要在内层值求出，还须乘内层导数。',
  R`设 \(F(x)=\sin(x^2)-\sin((x-1)^2)\)，不求稳定点全集，证明 \(x=\frac12\) 处导数为 \(2\cos(\frac14)\)。`,
  R`分别求导，\(F'(x)=2x\cos(x^2)-2(x-1)\cos((x-1)^2)\)。在 \(x=\frac12\)，两个余弦作用在同一个值 \(\frac14\)，系数之和是 2。`);
 add(8,'proof','实指数幂函数的求导',
  R`设 \(\alpha\in\mathbb R\)，求 \(y=x^\alpha\)（\(x>0\)）的导数。`,
  R`在正半轴写 \(y=e^{\alpha\ln x}\)。由链式法则，\(y'=e^{\alpha\ln x}\frac\alpha x=\alpha x^{\alpha-1}\)。\(\alpha=0\) 给常值函数的零导数，也包含在公式中。`,
  R`\(x>0\) 时，\((x^\alpha)'=(e^{\alpha\ln x})'=\alpha x^{\alpha-1}\)。`,
  '一般实指数借助指数和对数复合；先保证自变量为正。',
  R`设 \(F(x)=|x|^\alpha\) 当 \(x\ne0\)，\(F(0)=0\)，其中 \(\alpha>0\)。求非零处的导数，并确定何时在 0 可导。`,
  R`非零时 \(F'(x)=\alpha|x|^{\alpha-1}\operatorname{sgn}x\)。零点差商为 \(\operatorname{sgn}(h)|h|^{\alpha-1}\)。当 \(\alpha>1\) 两侧都趋零；等于 1 时两侧为相反的常值；小于 1 时绝对值发散。故仅 \(\alpha>1\) 时在 0 可导。`);
 add(9,'calculation','单层根式的链式法则',
  R`设 \(f(x)=\sqrt{x^2+1}\)，求 \(f'(0),f'(1)\)。`,
  R`内层恒正，\(f'(x)=\frac{1}{2\sqrt{x^2+1}}\cdot2x=\frac{x}{\sqrt{x^2+1}}\)。代入得 \(0,\frac1{\sqrt2}\)。`,
  R`\(f'(x)=\frac{x}{\sqrt{x^2+1}}\)，故 \(f'(0)=0,\ f'(1)=\frac1{\sqrt2}\)。`,
  '先写一般导式，再代入指定点。',
  R`设 \(f(x)=\sqrt{x^2+c}\)，\(c>0\)。求图形中切线斜率为 \(\frac12\) 的点。`,
  R`导数是 \(\frac{x}{\sqrt{x^2+c}}\)，指定正斜率要求 \(x>0\)。平方解得 \(4x^2=x^2+c\)，所以 \(x=\sqrt{\frac c3}\)，纵坐标为 \(2\sqrt{\frac c3}\)。`);
 add(10,'calculation','多层复合与化简',
  R`求导：（1）\(f(x)=\ln(x+\sqrt{1+x^2})\)；（2）\(f(x)=\tan^2(\frac1x)\)。`,
  R`（1）\(\sqrt{1+x^2}>|x|\)，真数恒正。求导得
\[\frac{1+\frac{x}{\sqrt{1+x^2}}}{x+\sqrt{1+x^2}}=\frac1{\sqrt{1+x^2}}.\]
（2）在 \(x\ne0,\ \cos(\frac1x)\ne0\) 时，依次对平方、正切、倒数三层求导，得 \(-\frac2{x^2}\tan(\frac1x)\sec^2(\frac1x)\)。`,
  R`（1）链式法则给 \(f'(x)=\frac{1+\frac{x}{\sqrt{1+x^2}}}{x+\sqrt{1+x^2}}=\frac1{\sqrt{1+x^2}}\)。（2）\(f'(x)=-\frac2{x^2}\tan(\frac1x)\sec^2(\frac1x)\)。`,
  '从最外层依次写到最内层。对数求导后先寻找可约去的公共因子。',
  R`令 \(u(x)=\ln(x+\sqrt{1+x^2})\)。不用常数函数判别定理，证明 \(u\) 是奇函数，并用本例公式核对导函数的奇偶性。`,
  R`因 \((\sqrt{1+x^2}-x)(\sqrt{1+x^2}+x)=1\)，取对数得 \(u(-x)=-u(x)\)。由本例 \(u'(x)=\frac1{\sqrt{1+x^2}}\)，是偶函数。`);
 add(11,'calculation','多个因子的对数求导',
  R`设 \(y=\frac{(x+5)^2(x-4)^{\frac13}}{(x+2)^5(x+4)^{\frac12}}\)，\(x>4\)。求 \(y'\)。`,
  R`各因子均为正，故 \(\ln y=2\ln(x+5)+\frac13\ln(x-4)-5\ln(x+2)-\frac12\ln(x+4)\)。按链式法则，
\[y'=y\left(\frac2{x+5}+\frac1{3(x-4)}-\frac5{x+2}-\frac1{2(x+4)}\right),\]
其中 \(y\) 即题给表达式。`,
  R`在 \(x>4\) 取对数后逐项求导得 \(\frac{y'}y=\frac2{x+5}+\frac1{3(x-4)}-\frac5{x+2}-\frac1{2(x+4)}\)，再乘 \(y\)。`,
  '对数把乘、除变成和、差。先检查各因子取对数是否合法。',
  R`对 \(x\ne0,1\) 令 \(F(x)=\frac{(x-1)^3}{x^2}\)。用 \(\ln|F|\) 求导并说明该导式是否可延用于 \(x=1\)。`,
  R`由 \(\ln|F|=3\ln|x-1|-2\ln|x|\)，在所给区间有 \(F'=F(\frac3{x-1}-\frac2x)=\frac{(x-1)^2(x+2)}{x^3}\)。按原有理式在 1 补定义成 0，则差商 \(\frac{(x-1)^2}{x^2}\to0\)，所以化简后的导式也给补定义后 \(x=1\) 的导数。`);
 add(12,'calculation','幂指函数求导',
  R`设 \(y=u(x)^{v(x)}\)，其中 \(u(x)>0\) 且 \(u,v\) 都可导，求导函数。`,
  R`写成 \(y=e^{v\ln u}\)，先用链式，再用乘积法则，得到
\[y'=u^v\left(v'\ln u+v\frac{u'}u\right).\]
底数内的导数通过 \(\ln u\) 的链式因子出现，指数内的导数通过乘积的另一项出现。`,
  R`\(y=e^{v\ln u}\)，故 \(y'=y(v'\ln u+v\frac{u'}u)\)。`,
  '底数和指数都变时，写成指数复合，乘积的两个部分都要求导。',
  R`在 \(x>0\) 上求 \(F(x)=(1+x)^{\frac1x}\) 的导数，并在公式中指出分母是否可为零。`,
  R`\(\ln F=\frac{\ln(1+x)}x\)，故 \(F'=F\frac{\frac{x}{1+x}-\ln(1+x)}{x^2}\)。定义区间内 \(x^2>0\) 且真数 \(1+x>0\)。`);
})();
