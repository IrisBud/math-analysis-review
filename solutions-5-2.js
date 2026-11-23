(() => {
  const R = String.raw;
  const pages = ['100', '100', '100–101', '101', '101', '101', '101–102', '102', '102'];
  const answerPages = ['182–183', '183–184', '184–186', '186', '186', '186', '186–187', '187', '187'];
  const numbered = items => items.map((item, index) => '(' + (index + 1) + ') ' + item).join('\n\n');
  const math = expression => '\\(' + expression + '\\)';

  function add(n, type, focus, statement, solution, exam, guidance, variant, variantSolution) {
    const page = pages[n - 1];
    const pdf = page.split('–').map(value => Number(value) + 13).join('–');
    window.REVIEW_SOLUTIONS['5.2:exercise:' + n] = {
      type, focus, statement, solution, exam, guidance, variant, variantSolution,
      reference: '华师大《数学分析》第六版上册 §5.2 习题 ' + n + '，印刷第 ' + page + ' 页（PDF 第 ' + pdf + ' 页）。',
      solutionSource: '对照题号对应的答案资料，印刷第 ' + answerPages[n - 1] + ' 页，并按第六版题面重新求导。',
      variantSource: '自编，围绕本题的求导结构。',
      verification:'题面、答案资料与数学步骤已逐题核对。'
    };
  }

  function calculations(n, focus, expressions, derivatives, explanations, guidance, variant, variantSolution) {
    add(n, 'calculation', focus,
      '求下列函数的导数。\n\n' + numbered(expressions.map(expression => math('y=' + expression))),
      numbered(derivatives.map((derivative, index) => math("y'=" + derivative) + '。' + explanations[index])),
      numbered(derivatives.map(derivative => math("y'=" + derivative))), guidance, variant, variantSolution);
  }

  add(1, 'calculation', '指定点求导与根式端点',
    R`求 (1) \(3x^4+2x^3+5\) 在 \(0,1\) 的导数，(2) \(\frac{x}{\cos x}\) 在 \(0,\pi\) 的导数，(3) \(\sqrt{1+\sqrt x}\) 在 \(0,1,4\) 的导数。`,
    R`(1) \(y'=12x^3+6x^2\)，分别得 \(0,18\)。

(2) 在 \(\cos x\ne0\) 时 \(y'=\frac{\cos x+x\sin x}{\cos^2x}\)，代入得 \(1,-1\)。

(3) \(x>0\) 时 \(y'=\frac{1}{4\sqrt x\sqrt{1+\sqrt x}}\)，在 \(1,4\) 分别得 \(\frac{\sqrt2}{8},\frac{\sqrt3}{24}\)。在 0，由有理化得到右差商 \(\frac{1}{\sqrt h(\sqrt{1+\sqrt h}+1)}\to+\infty\)，没有有限的右导数。`,
    R`(1) \(12x^3+6x^2\) 在两点取值 \(0,18\)。(2) 商法则得到 \(1,-1\)。(3) 在正点按链式法则得 \(\frac{\sqrt2}{8},\frac{\sqrt3}{24}\)。0 处右差商 \(\frac{1}{\sqrt h(\sqrt{1+\sqrt h}+1)}\to+\infty\)。`,
    '先查看指定点是内点还是端点。端点只能从定义域允许的一侧取差商。',
    R`设 \(f(x)=\sqrt{4+\sqrt[3]x}\)。求 \(f'(8)\)，并判断 \(f\) 在 0 是否可导。`,
    R`\(f'(8)=\frac{1}{24\sqrt6}\)。0 处有理化后差商为 \(\frac{1}{h^{\frac23}(\sqrt{4+\sqrt[3]h}+2)}\to+\infty\)，所以不可导。`);

  calculations(2, '线性、乘积与商的求导', [
    R`3x^2+2`, R`\frac{1-x^2}{1+x+x^2}`, R`x^n+nx`,
    R`\frac{x}{m}+\frac{m}{x}+2\sqrt x+\frac2{\sqrt x}`, R`x^3\log_3x`,
    R`e^x\cos x`, R`(x^2+1)(3x-1)(1-x^3)`, R`\frac{\tan x}{x}`,
    R`\frac{x}{1-\cos x}`, R`\frac{1+\ln x}{1-\ln x}`, R`(\sqrt x+1)\arctan x`,
    R`\frac{1+x^2}{\sin x+\cos x}`
  ], [
    R`6x`, R`-\frac{1+4x+x^2}{(1+x+x^2)^2}`, R`nx^{n-1}+n`,
    R`\frac1m-\frac{m}{x^2}+\frac1{\sqrt x}-\frac1{x^{\frac32}}`,
    R`3x^2\log_3 x+\frac{x^2}{\ln3}`, R`e^x(\cos x-\sin x)`,
    R`2x(3x-1)(1-x^3)+3(x^2+1)(1-x^3)-3x^2(x^2+1)(3x-1)`,
    R`\frac{x\sec^2x-\tan x}{x^2}`,
    R`\frac{1-\cos x-x\sin x}{(1-\cos x)^2}`,
    R`\frac{2}{x(1-\ln x)^2}`,
    R`\frac{\arctan x}{2\sqrt x}+\frac{\sqrt x+1}{1+x^2}\quad(x>0)`,
    R`\frac{2x(\sin x+\cos x)-(1+x^2)(\cos x-\sin x)}{(\sin x+\cos x)^2}`
  ], [
    '逐项求导。', '分母恒正，商法则展开分子后合并同类项。',
    R`当 \(n=1\) 时直接得 2。按题中整数幂的定义域使用幂的导数。`,
    R`在 \(x>0,\ m\ne0\)，根式两项可写为指数 \(\frac12,-\frac12\) 的幂。`,
    R`在 \(x>0\)，\((\log_3 x)'=\frac1{x\ln3}\)，再用乘积法则。`,
    '指数因子保持原形，余弦求导带负号。',
    '三个加项分别来自第一个、第二个、第三个因子的导数。',
    R`要求 \(x\ne0\) 且 \(\cos x\ne0\)，按商法则。`,
    R`当 \(\cos x\ne1\) 时按商法则，分母导数为 \(\sin x\)。`,
    R`在 \(x>0,\ x\ne e\)，商法则分子中的两个对数项抵消。`,
    R`内点按乘积法则。在 0，右差商 \((1+\sqrt h)\frac{\arctan h}{h}\to1\)，故右导数为 1。`,
    '原分母非零，分母求导为余弦减正弦。'
  ], '分数先找分母零点，复合的分子或分母求导后再套商法则。',
    R`给定 \(F(x)=\frac{(x^2+1)e^x}{x+1}\)，求 \(F'(0)\)，并确定这个函数在哪个点没有定义。`,
    R`分子在 0 的值与导数均为 1，分母在 0 的值与导数也都为 1。商法则给 \(F'(0)=1-1=0\)，且 \(F\) 在 \(x=-1\) 没有定义。`);

  calculations(3, '复合函数、幂指函数与定义域', [
    R`x\sqrt{1-x^2}`, R`(x^2-1)^3`, R`\left(\frac{1+x^2}{1-x}\right)^3`,
    R`\ln\ln x`, R`\ln\sin x`, R`\lg(x^2+x+1)`, R`\ln(x+\sqrt{1+x^2})`,
    R`\ln\frac{\sqrt{1+x}-\sqrt{1-x}}{\sqrt{1+x}+\sqrt{1-x}}`,
    R`(\sin x+\cos x)^3`, R`\cos^3(4x)`, R`\sin\sqrt{1+x^2}`,
    R`(\sin(x^2))^3`, R`\arcsin\frac1x`, R`(\arctan(x^3))^2`,
    R`\operatorname{arccot}\left(\frac{1+x}{1-x}\right)`, R`\arcsin(\sin^2x)`,
    R`e^{x+1}`, R`2^{\sin x}`, R`x^{\sin x}`, R`x^{x^x}`, R`e^{-x}\sin 2x`,
    R`\sqrt{x+\sqrt{x+\sqrt x}}`, R`\sin(\sin(\sin x))`,
    R`\sin\left(\frac{x}{\sin(\frac{x}{\sin x})}\right)`,
    R`\prod_{i=1}^{n}(x-a_i)^{\alpha_i}`,
    R`\frac{1}{\sqrt{a^2-b^2}}\arcsin\frac{a\sin x+b}{a+b\sin x}`
  ], [
    R`\frac{1-2x^2}{\sqrt{1-x^2}}`, R`6x(x^2-1)^2`,
    R`\frac{3(1+x^2)^2(1+2x-x^2)}{(1-x)^4}`, R`\frac1{x\ln x}`,
    R`\frac{\cos x}{\sin x}`, R`\frac{2x+1}{(x^2+x+1)\ln10}`,
    R`\frac1{\sqrt{1+x^2}}`, R`\frac1{x\sqrt{1-x^2}}`,
    R`3(\sin x+\cos x)^2(\cos x-\sin x)`, R`-12\cos^2(4x)\sin(4x)`,
    R`\frac{x\cos\sqrt{1+x^2}}{\sqrt{1+x^2}}`, R`6x\sin^2(x^2)\cos(x^2)`,
    R`-\frac1{|x|\sqrt{x^2-1}}`, R`\frac{6x^2\arctan(x^3)}{1+x^6}`,
    R`-\frac1{1+x^2}\quad(x\ne1)`, R`\frac{2\sin x\cos x}{\sqrt{1-\sin^4x}}`,
    R`e^{x+1}`, R`2^{\sin x}\ln2\cos x`,
    R`x^{\sin x}\left(\cos x\ln x+\frac{\sin x}{x}\right)`,
    R`x^{x^x}x^x\left((1+\ln x)\ln x+\frac1x\right)`,
    R`e^{-x}(2\cos 2x-\sin 2x)`,
    R`\frac{1+\frac{1+\frac1{2r}}{2s}}{2\sqrt{x+s}}\quad(r=\sqrt x,\ s=\sqrt{x+r})`,
    R`\cos(\sin(\sin x))\cos(\sin x)\cos x`,
    R`\cos\left(\frac{x}{\sin w}\right)\frac{\sin w-x\cos w\,w'}{\sin^2w}
    \quad\left(w=\frac{x}{\sin x},\ w'=\frac{\sin x-x\cos x}{\sin^2x}\right)`,
    R`y\sum_{i=1}^{n}\frac{\alpha_i}{x-a_i}`,
    R`\frac{\cos x}{|\cos x|\,|a+b\sin x|}\quad(\cos x\ne0)`
  ], [
    R`在 \(|x|<1\)，合并乘积法则的两项。在任一端点，根式是到端点距离的平方根量级，乘上 \(x\) 后系数不为零，单侧差商绝对值趋于无穷。`,
    R`内层 \(x^2-1\) 的导数为 \(2x\)。`,
    R`\(x\ne1\)。内层商的导数为 \(\frac{1+2x-x^2}{(1-x)^2}\)，再乘外层三次幂的导数。`,
    R`定义域 \(x>1\)，以 \(\ln x\) 为内层。`,
    R`只在 \(\sin x>0\) 的区间求导。`,
    R`二次式恒正，\(\lg u=\frac{\ln u}{\ln10}\)。`,
    R`\(\sqrt{1+x^2}>|x|\)，对数真数恒正。分子 \(1+\frac{x}{\sqrt{1+x^2}}\) 中消去对数真数。`,
    R`定义域 \(0<x\le1\)。根式分子分母同乘 \(\sqrt{1+x}-\sqrt{1-x}\)，把真数改写为 \(\frac{x}{1+\sqrt{1-x^2}}\) 后求导。在 \(x=1\)，令 \(h=1-x>0\)，函数值减去端点值等于 \(\ln(1-h)-\ln(1+\sqrt{2h-h^2})\sim-\sqrt{2h}\)，左差商趋于 \(+\infty\)。`,
    '外层三次幂，内层正弦与余弦之和。',
    '从立方到余弦再到四倍角，三个因子依次相乘。',
    R`内层根式的导数是 \(\frac{x}{\sqrt{1+x^2}}\)。`,
    '从立方、正弦到平方依次求导。',
    R`定义域 \(|x|\ge1\)。内点使用 \(\sqrt{1-\frac1{x^2}}=\frac{\sqrt{x^2-1}}{|x|}\)。在 \(x=\pm1\) 的内侧可取差商，借 \(1-\cos v\sim\frac{v^2}{2}\) 可知函数增量为距离的平方根量级，单侧差商无有限值。`,
    R`平方的导数先给 \(2\arctan(x^3)\)，再乘反正切和立方的导数。`,
    R`按教材反余切支，导数为 \(-\frac1{1+t^2}\)。代入商的导数，并用 \((1-x)^2+(1+x)^2=2(1+x^2)\)。`,
    R`\(\cos x\ne0\) 时反正弦的内层严格小于 1。在 \(a=\frac\pi2+k\pi\)，令 \(v=\frac\pi2-y(a+h)\)，则 \(1-\cos v=\sin^2h\sim h^2\)，从而 \(v\sim\sqrt2|h|\)，左右差商异号，故不可导。`,
    '内层一次式的导数为 1。',
    '先用常底数指数函数求导，再乘正弦的导数。',
    R`\(x>0\) 时 \(\ln y=\sin x\ln x\)，用乘积法则。`,
    R`在 \(x>0\)，\(\ln y=x^x\ln x\) 且 \((x^x)'=x^x(1+\ln x)\)，一次取对数便可涵盖整个正半轴。`,
    '两个加项分别由指数和二倍角正弦求导得到。',
    R`在 \(x>0\) 逐层套链式法则。由于 \(y(0)=0,\ y(h)\ge h^{\frac18}\)（\(h>0\)），0 的右差商趋于 \(+\infty\)。`,
    '每层正弦各产生一个余弦因子，内层的自变量始终保留。',
    R`要求 \(\sin x\ne0,\ \sin w\ne0\)。依次求 \(w'\)、中间商的导数和最外层正弦的导数。`,
    R`在底数全为正的区间，先取对数，把乘积化为和。若具体指数使原式也在其他区间成立，可使用乘积法则和相应实幂的求导范围单独核对。`,
    R`取 \(a^2>b^2\)，故分母 \(a+b\sin x\) 恒非零。令反正弦真数为 \(u\)，则 \(u'=\frac{(a^2-b^2)\cos x}{(a+b\sin x)^2}\)，且 \(1-u^2=\frac{(a^2-b^2)\cos^2x}{(a+b\sin x)^2}\)。在 \(\cos x=0\) 的点，\(u\) 达到 \(\pm1\)，且 \(1-u^2\) 与到该点距离的平方同阶。反正弦与端点值之差是 \(|h|\) 量级、符号固定，左右导数异号。`
  ], '从最外层列导数因子，遇到平方根或反正弦的端点须另算差商。',
    R`求 \(F(x)=\arcsin(\cos^2x)\) 在 \(\sin x\ne0\) 处的导数，并判断 \(x=0\) 是否可导。`,
    R`\(F'(x)=-\frac{2\sin x\cos x}{\sqrt{1-\cos^4x}}\)。在 0，设 \(v=\frac\pi2-F(h)\)，则 \(1-\cos v=\sin^2h\sim h^2\)，所以 \(v\sim\sqrt2|h|\)。左导数为 \(\sqrt2\)，右导数为 \(-\sqrt2\)，从而不可导。`);

  add(4, 'calculation', '函数关系中的自变量平移',
    R`在 \(f(x)=x^3\)、\(f(x+1)=x^3\)、\(f(x-1)=x^3\) 三种情形分别求 \(f'(x), f'(x+1), f'(x-1)\)。`,
    R`三种情形的 \(f(t)\) 依次为 \(t^3,(t-1)^3,(t+1)^3\)。先对 \(t\) 求导，再令 \(t=x,x+1,x-1\)。

(1) \(3x^2,\ 3(x+1)^2,\ 3(x-1)^2\)。

(2) \(3(x-1)^2,\ 3x^2,\ 3(x-2)^2\)。

(3) \(3(x+1)^2,\ 3(x+2)^2,\ 3x^2\)。`,
    R`写成 \(f(t)=(t+c)^3\)，三行的 \(c\) 依次为 \(0,-1,1\)。依次代入 \(f'(t)=3(t+c)^2\) 得 \(3(x+c)^2,\ 3(x+1+c)^2,\ 3(x-1+c)^2\)。`,
    '判断哪一个量占据函数自变量的位置，再换成自由变量。',
    R`若 \(f(2x-1)=x^2+1\)，求 \(f'(3)\) 和 \(f'(2x-1)\)。`,
    R`由 \(f(t)=\frac{(t+1)^2}{4}+1\) 得 \(f'(t)=\frac{t+1}2\)。两个所求结果依次为 2 和 \(x\)。`);

  add(5, 'calculation', '常参数与变量嵌套',
    R`\(g\) 可导，\(a\) 为常数。分别求 \(g(x+g(a)),g(x+g(x)),g(xg(a)),g(xg(x))\) 的导数。`,
    R`先把四个内层单独求导，分别得到 \(1,1+g'(x),g(a),g(x)+xg'(x)\)。链式法则给出

(1) \(g'(x+g(a))\)。

(2) \(g'(x+g(x))(1+g'(x))\)。

(3) \(g'(xg(a))g(a)\)。

(4) \(g'(xg(x))(g(x)+xg'(x))\)。`,
    R`对每项记内层为 \(u\)，直接写 \(g'(u)u'\)。四个 \(u'\) 依次为 \(1,1+g'(x),g(a),g(x)+xg'(x)\)。`,
    '常量 g(a) 仍可作乘法系数。g(x) 出现在内层时需继续求导。',
    R`若 \(g(0)=1,\ g'(0)=2,\ g'(1)=-1\)，求 \(F(x)=g(g(x)+x^2)\) 在 0 的导数。`,
    R`在 0 的内层取值为 1，内层导数为 \(g'(0)+2\cdot0=2\)。故 \(F'(0)=g'(1)\cdot2=-2\)。`);

  add(6, 'proof', '复合导数相等的必要条件',
    R`若在 \(x=1\) 处，\(f(x^2)\) 与 \(f^2(x)\) 的导数相等，且 \(f\) 在 1 可导，证明 \(f'(1)=0\) 或 \(f(1)=1\)。`,
    R`左边由链式法则求得 \(2f'(1)\)，右边由平方求导得 \(2f(1)f'(1)\)。相减得到 \(2f'(1)(1-f(1))=0\)，结论成立。`,
    R`\(2f'(1)=2f(1)f'(1)\)，故 \(f'(1)=0\) 或 \(f(1)=1\)。`,
    '对两个复合分别求导。相等后做因式分解，保留导数为零的情形。',
    R`若 \(f\) 在 1 可导，并且 \(f(x^3)\) 与 \(f(x)^3\) 在 1 处的导数相同，列出 \(f(1),f'(1)\) 的所有可能关系，再举出满足 \(f'(1)\ne0\) 且 \(f(1)<0\) 的例子。`,
    R`由 \(3f'(1)=3f(1)^2f'(1)\) 得 \(f'(1)=0\) 或 \(f(1)=\pm1\)。例如 \(f(x)=x-2\)，此时 \(f'(1)=1,\ f(1)=-1\)。`);

  add(7, 'proof', '双曲函数的导数公式',
    R`用 \(\sinh x=\frac{e^x-e^{-x}}2,\ \cosh x=\frac{e^x+e^{-x}}2,\ \tanh x=\frac{\sinh x}{\cosh x},\ \coth x=\frac{\cosh x}{\sinh x}\) 的定义，证明：(1) \((\sinh x)'=\cosh x\)，(2) \((\cosh x)'=\sinh x\)，(3) \((\tanh x)'=\frac1{\cosh^2x}\)，(4) \((\coth x)'=-\frac1{\sinh^2x}\)。`,
    R`指数求导直接给 \((\sinh x)'=\cosh x,\ (\cosh x)'=\sinh x\)。由定义也有 \(\cosh^2x-\sinh^2x=1\)。因此商法则给 \((\tanh x)'=\frac1{\cosh^2x}\)（全轴）和 \((\coth x)'=-\frac1{\sinh^2x}\)（\(x\ne0\)）。`,
    R`由指数的和差得前两式；两商求导后的分子分别为 \(\cosh^2x-\sinh^2x=1\) 和 \(\sinh^2x-\cosh^2x=-1\)。`,
    '由指数定义得到双曲恒等式和基本导数，再处理两种倒数关系。',
    R`在 \(x\ne0\) 上求 \(F(x)=\tanh x\coth x+\frac1{\cosh x}\) 的导数，并求 \(F'(0)\)（若以连续值补定义）。`,
    R`在非零处 \(\tanh x\coth x=1\)，所以 \(F'(x)=-\frac{\sinh x}{\cosh^2x}\)。连续补定义使式子在全轴等于 \(1+\frac1{\cosh x}\)，由同一求导式得 \(F'(0)=0\)。`);

  calculations(8, '双曲函数复合求导', [
    R`\sinh^3 x`, R`\cosh(\sinh x)`, R`\ln\cosh x`, R`\arctan(\tanh x)`
  ], [
    R`3\sinh^2x\cosh x`, R`\sinh(\sinh x)\cosh x`, R`\tanh x`,
    R`\frac1{\cosh^2x+\sinh^2x}`
  ], [
    '立方求导后乘双曲正弦的导数。', '外层双曲余弦求导成双曲正弦，内层仍保留。',
    '双曲余弦恒正，导数除以原函数即所求。',
    R`链式法则先写 \(\frac{1}{(1+\tanh^2x)\cosh^2x}\)，通分化简。`
  ], '先写外层函数导数，再乘内层在当前点的导数。',
    R`求 \(\ln(1-\tanh^2 x)\) 的导数。`,
    R`由 \(\cosh^2x-\sinh^2x=1\)，真数等于 \(\frac1{\cosh^2x}>0\)。原函数等于 \(-2\ln\cosh x\)，导数为 \(-2\tanh x\)。`);

  add(9, 'calculation', '反双曲函数及其复合',
    R`求 (1) \(\operatorname{arsinh}x\)，(2) \(\operatorname{arcosh}x\)，(3) \(\operatorname{artanh}x\)，(4) \(\operatorname{arcoth}x\)，(5) \(\operatorname{artanh}x-\operatorname{arcoth}\frac1x\)，(6) \(\operatorname{arsinh}(\tan x)\) 的导数。`,
    R`(1) 设 \(x=\sinh y\)。\(\cosh y=\sqrt{1+x^2}\)，反函数法则给 \(\frac1{\sqrt{1+x^2}}\)，适用于全轴。

(2) 取 \(y\ge0\) 的双曲余弦支。\(x>1\) 时 \(\sinh y=\sqrt{x^2-1}\)，故导数为 \(\frac1{\sqrt{x^2-1}}\)。在 \(x=1\)，由 \(\cosh y-1=2\sinh^2(\frac y2)\sim\frac{y^2}{2}\) 可知右差商趋于 \(+\infty\)。

(3) 设 \(x=\tanh y\)，用 \(\frac1{\cosh^2y}=1-\tanh^2y\) 得 \(\frac1{1-x^2}\)，其中 \(|x|<1\)。

(4) 设 \(x=\coth y\)，用 \(-\frac1{\sinh^2y}=1-\coth^2y\) 得 \(\frac1{1-x^2}\)，其中 \(|x|>1\)。

(5) 公共定义域是 \(0<|x|<1\)。第二项导数 \(\frac{-1}{x^2(1-\frac1{x^2})}=\frac1{1-x^2}\)，所以差的导数为 0。

(6) 在 \(\cos x\ne0\) 时，导数为 \(\frac{\sec^2x}{\sqrt{1+\tan^2x}}=|\sec x|\)。`,
    R`用反函数法则，(1)–(4) 依次得 \(\frac1{\sqrt{1+x^2}},\ \frac1{\sqrt{x^2-1}},\ \frac1{1-x^2},\ \frac1{1-x^2}\)，其中 (2)–(4) 分别要求 \(x>1,\ |x|<1,\ |x|>1\)。反双曲余弦在 1 没有有限右导数。(5) 两项导数相消得 0（\(0<|x|<1\)）；(6) 链式求导得 \(|\sec x|\)（\(\cos x\ne0\)）。`,
    '由反函数关系求倒数，根号的取值由反函数选择的支确定。',
    R`求 \(F(x)=\operatorname{arcosh}(1+x^2)\) 在 \(x\ne0\) 的导数，并判断其在 0 是否可导。`,
    R`当 \(x\ne0\)，\(F'(x)=\frac{2x}{|x|\sqrt{2+x^2}}\)。在 0，令 \(y=F(x)\ge0\)，由 \(x^2=\cosh y-1\sim\frac{y^2}{2}\) 得 \(y\sim\sqrt2|x|\)。左右差商趋于 \(-\sqrt2,\sqrt2\)，所以不可导。`);
})();
