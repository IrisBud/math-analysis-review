(() => {
  const R=String.raw;
  const bank=window.REVIEW_SOLUTIONS;
  const chen=(section,number,p)=>'陈纪修等《数学分析》第三版上册第四章 §'+section+' '+number+'，印刷第 '+p+' 页（PDF 第 '+(p+19)+' 页）。';
  const tang=(kind,n,p)=>'汤家凤《考研数学高等数学辅导讲义》第二章'+kind+'例 '+n+'，印刷第 '+p+' 页（PDF 第 '+(p+10)+' 页）。';
  function practice(id,variantSource,variant,variantSolution) {
    Object.assign(bank[id],{variantSource,variant,variantSolution});
  }
  function explain(id,chenSource,chenSolution) {
    Object.assign(bank[id],{chenSource,chenSolution});
  }

  practice('5.1:example:5',tang('题型一',6,39),
    R`令 \(f(0)=0\)，当 \(x\ne0\) 时 \(f(x)=\frac{x e^{\frac1x}}{1+e^{\frac1x}}\)。讨论 \(f\) 在 0 的可导性。`,
    R`0 处差商等于 \(\frac{e^{\frac1x}}{1+e^{\frac1x}}\)。左边指数因子趋于 0，故 \(f'_-(0)=0\)。右边将分子分母同除以 \(e^{\frac1x}\) 得 \(\frac1{1+e^{-\frac1x}}\to1\)，故 \(f'_+(0)=1\)。两个有限单侧导数不同，因而不可导。`);

  practice('5.1:exercise:3',tang('题型一',1,38),
    R`设 \(f\) 在 0 连续，且 \(\lim_{x\to0}\frac{f(x)-2}{\sin x}=1\)。求 \(f'(0)\)。`,
    R`\(\sin x\to0\)，因此 \(f(x)-2=\sin x\cdot\frac{f(x)-2}{\sin x}\to0\)。由连续性 \(f(0)=2\)。于是 \(\frac{f(x)-f(0)}x=\frac{f(x)-2}{\sin x}\frac{\sin x}{x}\to1\)，即 \(f'(0)=1\)。`);
  bank['5.1:exercise:3'].variantExamLabels = [
    '23-24期中考试T9改编题（举一反三；基准值 2 改为 0、分母 sin x 改为 x、极限值 1 改为 2）'
  ];
  bank['5.1:exercise:3'].variantSource += ' 与 23—24 期中 T9 对照：保留连续性和反求导数的目标，将基准函数值 2 改为 0、分母 sin x 改为 x、已知极限 1 改为 2。';

  practice('5.1:exercise:6',chen(2,'习题 5',110),
    R`设 \(a>0\)。证明双曲线 \(xy=a^2\) 任一点处的切线与两坐标轴围成的三角形面积恒为 \(2a^2\)。`,
    R`设切点横坐标 \(u\ne0\)。由 \(y=\frac{a^2}{x}\) 的差商 \(-\frac{a^2}{u(u+h)}\) 得切线斜率为 \(-\frac{a^2}{u^2}\)。点斜式给出两个坐标截距 \(2u,\,\frac{2a^2}u\)，取绝对值后相乘并除以 2，面积为 \(2a^2\)。`);

  practice('5.1:exercise:13',chen(2,'习题 3',110),
    R`设 \(f:\mathbb R\to\mathbb R\) 可导，且 \(f(1+\sin x)-3f(1-\sin x)=8x+o(x)\)（\(x\to0\)）。求曲线 \(y=f(x)\) 在 \((1,f(1))\) 处的切线。`,
    R`先取极限，得 \(-2f(1)=0\)，故 \(f(1)=0\)。再除以 \(\sin x\)；两边极限分别为 \(f'(1)+3f'(1)=4f'(1)\) 与 8，所以 \(f'(1)=2\)。切线为 \(y=2(x-1)\)。`);

  practice('5.2:example:5',chen(4,'习题 2(2)',127),
    R`求 \(F(x)=\ln(\csc x-\cot x)\) 的导数，并写出实数定义域。`,
    R`在 \(\sin x\ne0\) 时真数为 \(\frac{1-\cos x}{\sin x}\)，其中分子严格为正，故定义域为 \(\sin x>0\)。在这些点，\((\csc x-\cot x)'=-\csc x\cot x+\csc^2x=\csc x(\csc x-\cot x)\)。除以原真数得 \(F'(x)=\csc x\)。`);

  practice('5.2:example:9',chen(2,'习题 6(2)',110),
    R`求 \(F(x)=\sqrt{1-\cos x}\) 的全部不可导点及其左右导数。`,
    R`\(F(x)=\sqrt2|\sin(\frac x2)|\)，故仅可能在 \(a=2k\pi\) 不可导。在这些点 \(F(a)=0\)，\(F(a+h)=\sqrt2|\sin(\frac h2)|\sim\frac{|h|}{\sqrt2}\)。左右导数为 \(-\frac1{\sqrt2},\frac1{\sqrt2}\)，故恰是这些点不可导。`);

  practice('5.2:example:11',chen(4,'习题 4(5)',128)+' 将区间限定为各因子均为正的部分。',
    R`在 \(0<x<1\) 上，使用对数求导求 \(y=x\sqrt{\frac{1-x^3}{1+x^3}}\) 的导数。`,
    R`\(y>0\)，所以 \(\ln y=\ln x+\frac12\ln(1-x^3)-\frac12\ln(1+x^3)\)。于是 \(y'=y(\frac1x-\frac{3x^2}{2(1-x^3)}-\frac{3x^2}{2(1+x^3)})\)。`);

  practice('5.2:example:12',chen(4,'习题 4(2)',128)+' 在正半轴求导。',
    R`对 \(x>0\) 求 \(F(x)=(x^3+\sin x)^{\frac1x}\) 的导数。`,
    R`若 \(0<x\le1\)，\(\sin x>0\)；若 \(x>1\)，\(x^3>1\ge|\sin x|\)。所以底数 \(u=x^3+\sin x\) 始终为正。从 \(\ln F=\frac{\ln u}{x}\) 得 \(F'=F[\frac{3x^2+\cos x}{xu}-\frac{\ln u}{x^2}]\)。`);

  practice('5.2:exercise:2',chen(3,'例 4.3.13',118),
    R`求 \(y=e^x(x^2+3x-1)\arcsin x\) 在 \(|x|<1\) 的导数，并判断端点是否有有限单侧导数。`,
    R`乘积法则得 \(y'=e^x[(x^2+5x+2)\arcsin x+\frac{x^2+3x-1}{\sqrt{1-x^2}}]\)。多项式系数在 \(x=\pm1\) 分别为 \(3,-3\)，皆非零。由 \(1-\cos u\sim\frac{u^2}{2}\) 知反正弦的端点增量为距端点距离的平方根量级，另一个光滑因子的增量是线性量级，故端点差商无有限极限。`);

  practice('5.2:exercise:3',chen(4,'习题 1(8)',127)+' 补查内层等于 1 的点。',
    R`求 \(y=\arcsin(e^{-x^2})\) 在 \(x\ne0\) 的导数，并判断它在 0 是否可导。`,
    R`非零处 \(y'=-\frac{2xe^{-x^2}}{\sqrt{1-e^{-2x^2}}}\)。在 0，设 \(v=\frac\pi2-y(h)\)，则 \(1-\cos v=1-e^{-h^2}\sim h^2\)。故 \(v\sim\sqrt2|h|\)，左、右导数分别是 \(\sqrt2,-\sqrt2\)，所以不可导。`);

  practice('5.2:exercise:5',chen(4,'习题 3(8)',127),
    R`设 \(f\) 可导。求 \(F(x)=\frac1{f(f(x))}\) 的导数。`,
    R`在各层有定义且 \(f(f(x))\ne0\) 时，先求内层复合导数 \(f'(f(x))f'(x)\)，再用负一次幂的导数，得 \(F'(x)=-\frac{f'(f(x))f'(x)}{[f(f(x))]^2}\)。`);

  practice('5.3:example:1',chen(4,'习题 8(8)',128),
    R`求 \(x=\sqrt{1+t},\ y=\sqrt{1-t}\) 所确定的 \(y(x)\) 在 \(-1<t<1\) 的导数。`,
    R`\(x'=\frac1{2\sqrt{1+t}},\ y'=-\frac1{2\sqrt{1-t}}\)。相除得 \(-\frac{\sqrt{1+t}}{\sqrt{1-t}}\)。消参是 \(y=\sqrt{2-x^2}\)（\(0<x<\sqrt2\)），直接求导也得 \(-\frac{x}{y}\)。`);

  practice('5.3:example:2',tang('题型三',4,47),
    R`求极坐标曲线 \(r=e^\theta\) 在 \(\theta=\frac\pi6\) 处的直角坐标切线方程。`,
    R`参数方程为 \(x=e^\theta\cos\theta,\ y=e^\theta\sin\theta\)。斜率为 \(\frac{\sin\theta+\cos\theta}{\cos\theta-\sin\theta}\)，代指定参数得 \(2+\sqrt3\)。切点代入点斜式得 \(y-\frac12e^{\frac\pi6}=(2+\sqrt3)(x-\frac{\sqrt3}{2}e^{\frac\pi6})\)。`);

  practice('5.3:exercise:2',chen(4,'习题 8(4)',128)+' 补问两个参数的斜率。',
    R`设 \(a,b>0\)，\(x=ae^{-t},\ y=be^t\)。分别求 \(t=0\) 和 \(t=\ln2\) 处的切线斜率。`,
    R`\(x'=-ae^{-t}\ne0,\ y'=be^t\)，故 \(\frac{dy}{dx}=-\frac ba e^{2t}\)。在 \(t=0,\ln2\) 处分别为 \(-\frac ba,-\frac{4b}{a}\)。也可用 \(xy=ab\) 消参。`);

  practice('5.3:exercise:3',tang('题型三',3,47)+' 保留切线并加问法线。',
    R`设 \(x=e^t,\ y=2t+3t^2\)。求 \(t=0\) 处的切线与法线方程。`,
    R`切点为 \((1,0)\)。横向参数导数为 \(e^t\)，纵向参数导数为 \(2+6t\)，故 \(t=0\) 切线斜率是 2。切线为 \(y=2(x-1)\)，法线为 \(y=-\frac12(x-1)\)。`);

  practice('5.4:example:7',chen(5,'习题 7(2)',138),
    R`设 \(a,b>0,\ x=a\cos t,\ y=b\sin t\)。求 \(\sin t\ne0\) 时各局部支的二阶导数。`,
    R`一阶导为 \(-\frac ba\cot t\)，其对 \(t\) 的导数为 \(\frac ba\csc^2t\)。再除以 \(x'=-a\sin t\)，得到 \(\frac{d^2y}{dx^2}=-\frac b{a^2\sin^3t}\)。`);

  practice('5.4:exercise:3',chen(5,'习题 1(5)',138),
    R`求 \(y=\sin(x^3)\) 的二阶与三阶导数。`,
    R`由 \(y'=3x^2\cos(x^3)\) 得 \(y''=6x\cos(x^3)-9x^4\sin(x^3)\)。再求导，余弦项系数为 \(6-27x^6\)，正弦项系数为 \(-18x^3-36x^3\)，故 \(y'''=(6-27x^6)\cos(x^3)-54x^3\sin(x^3)\)。`);

  practice('5.4:exercise:5',chen(5,'习题 2(4)',138),
    R`求 \(y=\frac1{x^2-5x+6}\) 的 \(n\) 阶导数。`,
    R`在 \(x\ne2,3\) 时，\(y=\frac1{x-3}-\frac1{x-2}\)。分别对两个倒数求 \(n\) 阶导，得 \(y^{(n)}=(-1)^n n!(\frac1{(x-3)^{n+1}}-\frac1{(x-2)^{n+1}})\)。`);

  practice('5.5:example:3',chen(5,'习题 10',139),
    R`求 \(d^2(e^x)\)。(1) \(x\) 是自变量；(2) \(x=\varphi(t)\)，\(t\) 是自变量。`,
    R`(1) \((e^x)''=e^x\)，且 \(d^2x=0\)，所以 \(d^2(e^x)=e^x(dx)^2\)。

(2) \(d^2(e^x)=e^x[(dx)^2+d^2x]\)。代 \(dx=\varphi'(t)dt\)、\(d^2x=\varphi''(t)(dt)^2\)，得 \(e^{\varphi(t)}([\varphi'(t)]^2+\varphi''(t))(dt)^2\)。`);

  practice('5.5:example:6',chen(1,'习题 1',104),
    R`在半径 \(1\,\mathrm{cm}\) 的铁球表面包覆约 \(0.01\,\mathrm{cm}\) 厚的铜层。铜密度为 \(8.9\,\mathrm{g\,cm^{-3}}\)，用微分估算用铜质量。`,
    R`球体积 \(V=\frac43\pi r^3\)。铜层体积以半径增量 \(0.01\,\mathrm{cm}\) 的微分近似，为 \(4\pi\cdot1^2\cdot0.01=0.04\pi\,\mathrm{cm^3}\)。乘以密度，质量约为 \(0.356\pi\,\mathrm g\approx1.12\,\mathrm g\)。`);

  practice('5.5:exercise:3',chen(5,'习题 9(5)',139),
    R`以 \(x\) 为自变量，求 \(y=x\sin3x\) 的三阶微分。`,
    R`莱布尼茨公式中只保留 \(x\) 的零、一阶：\(y'''=x(-27\cos3x)+3(-9\sin3x)\)。所以 \(d^3y=-27(x\cos3x+\sin3x)(dx)^3\)。`);

  explain('5.1:example:6',chen(3,'例 4.3.1 与例 4.3.2',111)+' 陈书以差商证明正弦和对数基础公式；以下重写其中正弦一步。',
    R`用 \(\sin(x+h)-\sin x=2\cos(x+\frac h2)\sin(\frac h2)\) 将差商写为 \(\cos(x+\frac h2)\frac{\sin(\frac h2)}{\frac h2}\)。两因子分别趋于 \(\cos x\) 与 1。类似地，余弦差商为 \(-\sin(x+\frac h2)\frac{\sin(\frac h2)}{\frac h2}\)，极限为 \(-\sin x\)。`);

  explain('5.2:example:1',chen(3,'例 4.3.12',118)+' 陈例给出任意多项式的导数。',
    R`设 \(P(x)=\sum_{k=0}^n a_k x^k\)。由有限和求导、常数倍以及幂公式有 \(P'(x)=\sum_{k=1}^n k a_k x^{k-1}\)。代本题 \(a_3=1,a_2=5,a_1=-9,a_0=\pi\)，得 \(3x^2+10x-9\)。`);

  for(const [id,section,number,page] of [
    ['5.3:exercise:4',4,'习题 11',128],
    ['5.4:example:6',5,'习题 3',138],
    ['5.4:exercise:8',5,'习题 8(2)',139],
    ['5.4:exercise:9',5,'习题 5(1)',138],
    ['5.4:exercise:10',5,'习题 5(2)',138],
    ['5.total:exercise:4',4,'习题 6',128],
    ['5.total:exercise:9',3,'习题 10',119]
  ]) {
    bank[id].solutionSource += ' 同一结论亦见'+chen(section,number,page)+' 上方解答按华师大题目的全部要求核算。';
  }
})();
